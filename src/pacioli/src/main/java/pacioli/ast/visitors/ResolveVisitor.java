/*
 * Copyright 2027 Paul Griffioen
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

package pacioli.ast.visitors;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.Stack;

import com.github.pgriffel.mvm_api.values.matrix.IndexSet;
import com.github.pgriffel.mvm_api.values.matrix.MatrixDimension;

import pacioli.ast.Transformation;
import pacioli.ast.Node;
import pacioli.ast.definition.*;
import pacioli.ast.expression.*;
import pacioli.ast.unit.*;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliBug;
import pacioli.compiler.PacioliException;
import pacioli.compiler.PacioliFile;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.SymbolTable;
import pacioli.symboltable.info.*;
import pacioli.types.TypeContext;
import pacioli.types.ast.*;
import pacioli.types.type.TypeIdentifier;
import pacioli.types.type.matrix.IndexType;
import pacioli.types.type.matrix.MatrixType;

public class ResolveVisitor implements Transformation {

    private Deque<SymbolTable<TypeInfo>> typeTables = new ArrayDeque<>();
    private Deque<SymbolTable<ValueInfo>> valueTables = new ArrayDeque<>();

    private Stack<String> statementResult = new Stack<String>();

    private PacioliFile file;

    // -------------------------------------------------------------------------
    // Constructor
    // -------------------------------------------------------------------------

    public ResolveVisitor(PacioliTable env) {
        typeTables.push(env.types());
        valueTables.push(env.values());
        this.file = env.file();
    }

    // -------------------------------------------------------------------------
    // Visitors
    // -------------------------------------------------------------------------

    @Override
    public Toplevel visit(Toplevel node) {
        return new Toplevel(node.location(), (ExpressionNode) node.body.accept(this));
    }

    @Override
    public TypeDefinition visit(TypeDefinition node) {
        typeTables.push(createSymbolTable(node.createContext(), node.location()));

        var resolved = (TypeDefinition) Transformation.super.visit(node);

        typeTables.pop();

        return resolved;
    }

    @Override
    public UnitVectorDefinition visit(UnitVectorDefinition node) {
        String name = node.name();

        // Lookup the name in the symbol table stack, check it's existence and store it
        // in the new unit node. TODO: is this the proper place? Should the accept
        // called above do that?
        TypeInfo typeInfo = typeTables.peek().lookup(name);

        if (typeInfo == null) {
            throw new PacioliException(node.location(), "Type '%s' unknown", name);
        }

        var resolved = (UnitVectorDefinition) Transformation.super.visit(node);

        var unitNode = resolved.unitNode.withInfo(typeInfo);

        return new UnitVectorDefinition(node.location(), resolved.indexSetNode, unitNode, resolved.items);
    }

    @Override
    public InstanceDefinition visit(InstanceDefinition node) {
        throw new UnsupportedOperationException(
                "Resolving class instances is part of type class resolving. This should not be called.");
    }

    @Override
    public LambdaNode visit(LambdaNode node) {

        // Create the node's symbol table
        SymbolTable<ValueInfo> table = new SymbolTable<ValueInfo>(valueTables.peek());

        // Create a symbol info record for each lambda parameter and store it in the
        // table
        for (String arg : node.arguments) {
            // TODO: check that definition is left empty is okay
            ValueInfo.Builder builder = ValueInfo.builder()
                    .name(arg)
                    .isGlobal(false)
                    .isMonomorphic(true)
                    .location(node.location())
                    .isPublic(false);
            table.put(arg, builder.build());
        }

        // Push the symboltable on the stack and resolve the body
        valueTables.push(table);

        var lambda = (LambdaNode) Transformation.super.visit(node);

        valueTables.pop();

        lambda = lambda.withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

        return lambda;
    }

    @Override
    public ForTupleNode visit(ForTupleNode node) {
        // Create the node's symbol table
        var table = new SymbolTable<ValueInfo>(valueTables.peek());

        // Create a symbol info record for each lambda parameter and store it in the
        // table
        for (IdentifierNode arg : node.vars) {
            // TODO: check that definition is left empty is okay
            ValueInfo.Builder builder = ValueInfo.builder()
                    .name(arg.name())
                    .isGlobal(false)
                    .isMonomorphic(true)
                    .location(node.location())
                    .isPublic(false);
            table.put(arg.name(), builder.build());
        }

        // Push the symboltable on the stack and resolve the body
        valueTables.push(table);
        var forNode = (ForTupleNode) Transformation.super.visit(node);
        valueTables.pop();

        forNode = forNode.withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

        return forNode;
    }

    @Override
    public ForNode visit(ForNode node) {
        // Create the node's symbol table
        // SymbolTable<ValueInfo> table = valueTables.peek();
        var table = new SymbolTable<ValueInfo>(valueTables.peek());

        // Create a symbol info record for each lambda parameter and store it in the
        // table
        String arg = node.var.name();
        // TODO: check that definition is left empty is okay
        ValueInfo.Builder builder = ValueInfo.builder()
                .name(arg)
                .isGlobal(false)
                .isMonomorphic(true)
                .location(node.location())
                .isPublic(false);
        table.put(arg, builder.build());

        // Push the symboltable on the stack and resolve the body
        valueTables.push(table);
        var forNode = (ForNode) Transformation.super.visit(node);
        valueTables.pop();

        forNode = forNode.withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

        return forNode;
    }

    @Override
    public IdentifierNode visit(IdentifierNode node) {

        // Lookup the info record
        ValueInfo info = valueTables.peek().lookup(node.name());

        // Check that it exists
        if (info == null) {
            if (!node.hasInfo()) {
                throw new PacioliException(node.location(), "Identifier '%s' unknown", node.name());
            } else {
                return node;
            }
        } else {
            // Store the record in the identifier
            return new IdentifierNode(node.location(), node.name(), node.kind(), info);
        }
    }

    @Override
    public ApplicationNode visit(ApplicationNode node) {

        if (node.function instanceof IdentifierNode id) {
            ValueInfo info = valueTables.peek().lookup(id.name());

            if (info == null) {
                throw new PacioliException(id.location(), "Function '%s' unknown", id.name());
            }

            info.definition().ifPresent(def -> {

                if (def.body instanceof LambdaNode lambda) {
                    if (lambda.arguments.size() != node.arguments.size() && !lambda.varArgs) {
                        new PacioliException(node.location(),
                                "Number of arguments %s do not match required %s",
                                node.arguments.size(),
                                lambda.arguments.size());
                    }
                }
            });
        }

        return (ApplicationNode) Transformation.super.visit(node);
    }

    @Override
    public AssignmentNode visit(AssignmentNode node) {

        // Find the info. It should have been created in a statement node.
        ValueInfo info = valueTables.peek().lookup(node.var.name());

        if (info == null) {
            throw new PacioliBug(node.location(), "Variable '%s' is not resolved", node.var.name());
        }

        var resolved = (AssignmentNode) Transformation.super.visit(node);

        // Store the info in the variable and resolve the value
        // TODO: this mutates the original var!!!
        // resolved.var.setInfo(info);
        var var = resolved.var.withInfo(info);

        return new AssignmentNode(resolved.location(), var, resolved.value);
    }

    @Override
    public MatrixTypeNode visit(MatrixTypeNode node) {
        var typeNode = (TypeNode) node.typeNode.accept(this);

        var resolved = node.transform(typeNode);

        // Evaluate the matrix type and store the matrix type's row and column dimension
        MatrixType matrixType = (MatrixType) typeNode.evalType();

        resolved.rowDim = compileTimeMatrixDimension(matrixType.rowDimension());
        resolved.columnDim = compileTimeMatrixDimension(matrixType.columnDimension());

        return resolved;
    }

    @Override
    public ConversionNode visit(ConversionNode node) {
        var typeNode = (TypeNode) node.typeNode.accept(this);

        var resolved = node.transform(typeNode);

        // Evaluate the matrix type and store the matrix type's row and column dimension
        MatrixType matrixType = (MatrixType) typeNode.evalType();

        resolved.rowDim = compileTimeMatrixDimension(matrixType.rowDimension());
        resolved.columnDim = compileTimeMatrixDimension(matrixType.columnDimension());

        // Check that the dimensions exist
        if (resolved.rowDim == null || resolved.columnDim == null) {
            throw new PacioliException(node.typeNode.location(), "Expected a closed matrix type");
        }

        return resolved;
    }

    @Override
    public MatrixLiteralNode visit(MatrixLiteralNode node) {
        var typeNode = (TypeNode) node.typeNode.accept(this);

        var resolved = node.transform(typeNode);

        // Evaluate the matrix type and store the matrix type's row and column dimension
        MatrixType matrixType = (MatrixType) typeNode.evalType();

        resolved.rowDim = compileTimeMatrixDimension(matrixType.rowDimension());
        resolved.columnDim = compileTimeMatrixDimension(matrixType.columnDimension());

        // Check that the dimensions exist
        if (resolved.rowDim == null || resolved.columnDim == null) {
            throw new PacioliException(node.typeNode.location(), "Expected a closed matrix type");
        }

        return resolved;
    }

    @Override
    public ReturnNode visit(ReturnNode node) {
        if (statementResult.isEmpty()) {
            throw new PacioliBug(node.location(), "No result place for return");
        }

        var resolved = (ReturnNode) Transformation.super.visit(node);

        // Pick up the name for the result place that was set by the StatementNode
        // visit and store the info for the result place for later use
        resolved = resolved.withResultInfo(valueTables.peek().lookup(statementResult.peek()));

        return resolved;
    }

    @Override
    public ReturnVoidNode visit(ReturnVoidNode node) {
        if (statementResult.isEmpty()) {
            throw new PacioliBug(node.location(), "No result place for return");
        }

        var resolved = (ReturnVoidNode) Transformation.super.visit(node);

        // Pick up the name for the result place that was set by the StatementNode
        // visit and store the info for the result place for later use
        resolved = resolved.withResultInfo(valueTables.peek().lookup(statementResult.peek()));

        return resolved;
    }

    @Override
    public StatementNode visit(StatementNode node) {

        ReturnNode returnsValueWitness = null;
        ReturnVoidNode returnsVoiditness = null;

        // TODO: locallyAssignedVariables can be solved with this loop.
        for (Node nd : node.body.mutatingStatements()) {
            if (nd instanceof AssignmentNode as) {
            } else if (nd instanceof ReturnNode as) {
                returnsValueWitness = as;
            } else if (nd instanceof ReturnVoidNode as) {
                returnsVoiditness = as;
            } else if (nd instanceof TupleAssignmentNode as) {
            } else {
            }
        }

        if (returnsValueWitness != null && returnsVoiditness != null) {
            throw new PacioliException(returnsValueWitness.location(),
                    "Cannot return a value while there is an empty return in %s",
                    returnsVoiditness.location().description());
        }

        // Create a symbol table for all assigned variables in scope and the result
        // place, and a table for the shadowed variables
        var table = new SymbolTable<ValueInfo>(valueTables.peek());

        // Create a place for the statement result
        String resultName = table.freshSymbolName();

        // Create an info record for the result and put it in the symbol table
        ValueInfo resultInfo = ValueInfo.builder()
                .name(resultName)
                .isGlobal(false)
                .isMonomorphic(false)
                .location(node.location())
                .isPublic(false)
                .build();

        table.put(resultName, resultInfo);

        // Find all assigned variables
        for (IdentifierNode id : node.body.locallyAssignedVariables()) {

            ValueInfo info = table.lookupLocally(id.name());

            // Create a value info record for the mutable (IsRef == true) variable
            if (info == null) { // Equality in the set is not on names. The set does not make sense. Use
                                // locallyAssignedNames where applicable!!!
                info = ValueInfo.builder()
                        .name(id.name())
                        .isGlobal(false)
                        .isMonomorphic(false)
                        .location(id.location())
                        .isPublic(false)
                        .isRef(true)
                        .build();

                table.put(id.name(), info);
            }
        }

        // Resolve the body
        statementResult.push(resultName);
        valueTables.push(table);
        var resolved = (StatementNode) Transformation.super.visit(node);
        valueTables.pop();
        statementResult.pop();

        // If an assigned variable shadows another value then remember that for
        // initialization in generated code
        for (IdentifierNode id : node.body.locallyAssignedVariables()) {
            ValueInfo shadowedInfo = valueTables.peek().lookup(id.name());

            if (shadowedInfo != null) {
                if (!shadowedInfo.isGlobal()) {
                    resolved.shadowed.put(id.name(), shadowedInfo);
                }
            }
        }

        resolved = resolved.withResultInfo(resultInfo);

        resolved = resolved.setVoid(returnsValueWitness == null);

        resolved = resolved.withTable(PacioliTable.initial(this.file, table, typeTables.peek()));

        return resolved;
    }

    @Override
    public TupleAssignmentNode visit(TupleAssignmentNode node) {

        var resolved = (TupleAssignmentNode) Transformation.super.visit(node);

        // Find the infos for the vars. They should have been created in a statement
        // node.
        var vars = resolved.vars
                .stream()
                .map(var -> {
                    ValueInfo info = valueTables.peek().lookup(var.name());
                    assert (info != null);

                    // Store the info in the variable and resolve the value
                    return var.withInfo(info);
                })
                .toList();

        return new TupleAssignmentNode(resolved.location(), vars, resolved.tuple);
    }

    @Override
    public BangTypeNode visit(BangTypeNode node) {

        // Find the info for the index set
        TypeInfo indexSetInfo = typeTables.peek().lookup(node.indexSetName());

        if (indexSetInfo == null) {
            throw new PacioliException(
                    node.location(),
                    "Index set '%s' unknown",
                    node.indexSetName());
        }

        TypeIdentifierNode indexSet = node.indexSet().withInfo(indexSetInfo);

        // Find the info for the (optional) unit
        TypeIdentifierNode unit = node.unit().map(unitId -> {
            String fullName = node.fullName();

            TypeInfo unitInfo = typeTables.peek().lookup(fullName);

            if (unitInfo == null) {
                throw new PacioliException(node.location(), "Vector unit %s unknown", fullName);
            }

            return unitId.withInfo(unitInfo);
        }).orElse(null);

        return new BangTypeNode(node.location(), indexSet, unit);
    }

    @Override
    public SchemaNode visit(SchemaNode node) {

        var table = createSymbolTable(node.createContext(), node.location());

        typeTables.push(table);

        var resolved = (SchemaNode) Transformation.super.visit(node);

        typeTables.pop();

        return resolved;
    }

    @Override
    public TypeIdentifierNode visit(TypeIdentifierNode node) {

        // Find the node's name
        String name = node.name();

        // Lookup the name in the symbol table stack and check it's existence
        TypeInfo typeInfo = typeTables.peek().lookup(name);

        if (typeInfo == null) {
            throw new PacioliException(node.location(), "Type '%s' unknown", name);
        }

        return new TypeIdentifierNode(node.location(), name, typeInfo);

    }

    @Override
    public UnitIdentifierNode visit(UnitIdentifierNode node) {

        UnitInfo unitInfo = (UnitInfo) typeTables.peek().lookup(node.name());

        if (unitInfo == null) {
            throw new PacioliException(node.location(), "unit %s unknown", node.name());
        }

        var resolved = (UnitIdentifierNode) Transformation.super.visit(node);

        resolved = resolved.withInfo(unitInfo);

        return resolved;
    }

    @Override
    public LetNode visit(LetNode node) {

        // Create the node's symbol table
        var table = new SymbolTable<ValueInfo>(valueTables.peek());

        LetNode.BindingNode bindingNode;

        if (node.binding instanceof LetBindingNode binding) {
            bindingNode = (LetBindingNode) binding.accept(this);

            table.put(binding.var, localValueInfo(binding.var, node.location(), false));
        } else if (node.binding instanceof LetTupleBindingNode binding) {
            bindingNode = (LetTupleBindingNode) binding.accept(this);

            for (IdentifierNode var : binding.vars) {
                table.put(var.name(), localValueInfo(var.name(), var.location(), false));
            }
        } else if (node.binding instanceof LetFunctionBindingNode binding) {
            bindingNode = (LetFunctionBindingNode) binding.accept(this);

            table.put(binding.name.name(), localValueInfo(binding.name.name(), node.location(), false));
        } else {
            throw new RuntimeException("Unexpected let binding");
        }

        // Push the symboltable on the stack and resolve the body
        valueTables.push(table);
        var body = (ExpressionNode) node.body.accept(this);
        valueTables.pop();

        var letNode = node.transform(bindingNode, body);

        letNode = letNode.withTable(PacioliTable.initial(this.file, table, typeTables.peek()));

        return letNode;
    }

    @Override
    public LetFunctionBindingNode visit(LetFunctionBindingNode node) {
        SymbolTable<ValueInfo> table = new SymbolTable<ValueInfo>(valueTables.peek());

        for (IdentifierNode argument : node.args) {
            ValueInfo info = localValueInfo(argument.name(), argument.location(), true);
            table.put(argument.name(), info);
            // argument.setInfo(info); // why set this?
        }

        valueTables.push(table);
        var binding = (LetFunctionBindingNode) Transformation.super.visit(node);
        valueTables.pop();

        binding = binding.withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

        return binding;
    }

    @Override
    public ComprehensionNode visit(ComprehensionNode node) {
        if (node.hasOperator()) {
            throw new UnsupportedOperationException("Comprehension op must have been desugared!");
        }

        var values = new SymbolTable<ValueInfo>(valueTables.peek());
        var types = new SymbolTable<TypeInfo>(typeTables.peek());

        // Remember the current PacioliTable for lowering later
        // node.setTable(PacioliTable.initial(this.file, values, types));

        // valueTables.push(values);

        int pushedTables = 0;
        List<ComprehensionNode.Clause> clauses = new ArrayList<>();

        // Resolve the comprehension clauses
        for (ComprehensionNode.Clause clause : node.clauses) {
            // clause.accept(this);
            if (clause instanceof ComprehensionNode.GeneratorClause generator) {
                var body = (ExpressionNode) generator.expression.accept(this);

                String name = generator.varName();

                // Create an info for the generator variable
                ValueInfo info = localValueInfo(name, generator.location(), true);

                // Create a symbol table and add the info
                SymbolTable<ValueInfo> table = new SymbolTable<ValueInfo>(valueTables.peek());

                // Link the generator variable to the info when transforming
                var resolvedGenerator = generator.transform(generator.id.withInfo(info), body);

                resolvedGenerator = resolvedGenerator
                        .withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

                table.put(name, info);

                clauses.add(resolvedGenerator);

                // Resolve the generator expression
                valueTables.push(table);
                pushedTables++;

            } else if (clause instanceof ComprehensionNode.TupleGeneratorClause generator) {

                var body = (ExpressionNode) generator.expression.accept(this);

                // Create a symbol table
                SymbolTable<ValueInfo> table = new SymbolTable<ValueInfo>(valueTables.peek());

                var ids = generator.ids.stream().map(id -> {
                    String name = id.name();
                    // Create an info for the generator variable
                    ValueInfo info = localValueInfo(name, generator.location(), true);

                    table.put(name, info);

                    // Link the generator variable to the info
                    return id.withInfo(info);
                }).toList();

                var resolvedGenerator = generator.transform(ids, body);

                resolvedGenerator = resolvedGenerator
                        .withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

                clauses.add(resolvedGenerator);

                // Resolve the generator expression
                valueTables.push(table);
                pushedTables++;

            } else if (clause instanceof ComprehensionNode.AssignmentClause assignment) {
                var assignmentValue = (ExpressionNode) assignment.value.accept(this);

                String name = assignment.varName();

                // Create an info for the generator variable
                ValueInfo info = localValueInfo(name, assignment.location(), true);

                // Link the generator variable to the info when transforming
                var resovled = assignment.transform(assignment.id.withInfo(info), assignmentValue);

                // Create a symbol table and add the info
                SymbolTable<ValueInfo> table = new SymbolTable<ValueInfo>(valueTables.peek());

                resovled = resovled.withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

                table.put(name, info);

                clauses.add(resovled);

                // Resolve the generator expression
                valueTables.push(table);
                pushedTables++;

            } else if (clause instanceof ComprehensionNode.TupleAssignmentClause assignment) {
                var assignmentValue = (ExpressionNode) assignment.value.accept(this);

                // Create a symbol table
                SymbolTable<ValueInfo> table = new SymbolTable<ValueInfo>(valueTables.peek());

                var ids = assignment.ids.stream().map(id -> {
                    String name = id.name();
                    // Create an info for the generator variable
                    ValueInfo info = localValueInfo(name, assignment.location(), true);

                    table.put(name, info);

                    // Link the generator variable to the info
                    return id.withInfo(info);
                }).toList();

                var resolved = assignment.transform(ids, assignmentValue);

                resolved = resolved.withTable(PacioliTable.initial(node.location().file(), table, typeTables.peek()));

                clauses.add(resolved);

                // Resolve the generator expression
                valueTables.push(table);
                pushedTables++;

            } else if (clause instanceof ComprehensionNode.FilterClause filter) {
                clauses.add(filter.transform((ExpressionNode) filter.expression.accept(this)));
            } else {
                throw new RuntimeException("Unknown comprehension case");
            }
        }

        // Resolve the comprehension expression
        var body = (ExpressionNode) node.expression.accept(this);

        for (int i = 0; i < pushedTables; i++) {
            valueTables.pop();
        }

        var resolvedComprehension = node.transform(body, clauses);

        // resolvedComprehension.setTable(PacioliTable.initial(this.file, values,
        // types));

        return resolvedComprehension.withTable(PacioliTable.initial(this.file, values, types));
    }

    // this is not visitor logic. move to IndexType!?
    private MatrixDimension compileTimeMatrixDimension(IndexType dimType) {
        if (dimType.isVar()) {
            return null;
        } else {
            List<IndexSet> sets = new ArrayList<IndexSet>();
            for (TypeIdentifier id : dimType.getIndexSets()) {
                TypeInfo symbolInfo = typeTables.peek().lookup(id.name());
                if (symbolInfo instanceof IndexSetInfo) {
                    IndexSetInfo indexSetInfo = (IndexSetInfo) symbolInfo;
                    assert (indexSetInfo != null); // exception throwen
                    assert (indexSetInfo.definition().isPresent());
                    if (indexSetInfo.definition().get().isDynamic()) {
                        // Hack to handle dynamic index sets
                        return null;
                    }
                    sets.add(indexSetInfo.definition().get().indexSet());
                } else {
                    throw new RuntimeException(String.format("%s", id.name()));
                }
            }
            return new MatrixDimension(sets);
        }
    }

    private SymbolTable<TypeInfo> createSymbolTable(TypeContext context, Location location) {

        // Create the node's symbol table
        SymbolTable<TypeInfo> table = new SymbolTable<TypeInfo>(typeTables.peek());

        // Add info records for all variables
        for (String arg : context.typeVars()) {
            table.put(arg, new TypeVarInfo(arg, false, false, location));
        }
        for (String arg : context.opVars()) {
            table.put(arg, new ParametricInfo(arg, false, false, location));
        }
        for (String arg : context.indexVars()) {
            table.put(arg, new IndexSetInfo(arg, false, false, location));
        }
        for (String arg : context.unitVars()) {
            if (arg.contains("!")) {
                table.put(arg, new VectorBaseInfo(arg, false, false, location));
            } else {
                table.put(arg, new ScalarBaseInfo(arg, false, false, location, ""));
            }

        }

        return table;

    }

    private ValueInfo localValueInfo(String name, Location location, boolean monomorphic) {
        return ValueInfo.builder()
                .name(name)
                .isGlobal(false)
                .isMonomorphic(monomorphic)
                .location(location)
                .isPublic(false)
                .build();
    }
}
