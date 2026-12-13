/*
 * Copyright 2026 Paul Griffioen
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

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Stack;

import pacioli.ast.IdentityVisitor;
import pacioli.ast.Node;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.AssignmentNode;
import pacioli.ast.expression.BranchNode;
import pacioli.ast.expression.ConstNode;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.DataDefinitionNode;
import pacioli.ast.expression.DataQueryNode;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.ForNode;
import pacioli.ast.expression.ForTupleNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IfStatementNode;
import pacioli.ast.expression.KeyNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetBindingNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.ListLiteralNode;
import pacioli.ast.expression.SetLiteralNode;
import pacioli.ast.sugar.ComprehensionNode;
import pacioli.ast.sugar.LetFunctionBindingNode;
import pacioli.ast.sugar.LetTupleBindingNode;
import pacioli.ast.sugar.RecordDefinition;
import pacioli.compiler.PacioliException;
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.MatrixTypeNode;
import pacioli.ast.expression.ProjectionNode;
import pacioli.ast.expression.ReturnNode;
import pacioli.ast.expression.ReturnVoidNode;
import pacioli.ast.expression.SequenceNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.expression.StringNode;
import pacioli.ast.expression.TupleAssignmentNode;
import pacioli.ast.expression.WhileNode;
import pacioli.ast.expression.ForNode.Kind;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.SymbolTable;
import pacioli.symboltable.info.IndexSetInfo;
import pacioli.symboltable.info.ParametricInfo;
import pacioli.symboltable.info.ValueInfo;
import pacioli.types.Typing;
import pacioli.types.type.FunctionType;
import pacioli.types.type.OperatorConst;
import pacioli.types.type.ParametricType;
import pacioli.types.type.TypeIdentifier;
import pacioli.types.type.TypeObject;
import pacioli.types.type.TypeVar;
import pacioli.types.type.Var;
import pacioli.types.type.matrix.IndexList;
import pacioli.types.type.matrix.MatrixType;

public class TypeInference extends IdentityVisitor {

    private Stack<Typing> typingStack = new Stack<Typing>();
    private PacioliTable defaultTypes;

    public TypeInference(PacioliTable defaultTypes) {
        this.defaultTypes = defaultTypes;
    }

    private ParametricInfo findInfo(String name) {
        ParametricInfo type = (ParametricInfo) this.defaultTypes.types().lookup(name);
        if (type == null) {
            throw new RuntimeException("Unknown type: " + name);
        }
        return type;
    }

    private ParametricType newVoidType() {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "Void"), findInfo("Void")),
                new ArrayList<TypeObject>());
    }

    private ParametricType newBooleType() {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "Boole"), findInfo("Boole")),
                new ArrayList<TypeObject>());
    }

    private ParametricType newStringType() {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "String"), findInfo("String")),
                new ArrayList<TypeObject>());
    }

    private ParametricType newTupleType(List<TypeObject> args) {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "Tuple"), findInfo("Tuple")),
                args);
    }

    private ParametricType newListType(TypeObject arg) {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "List"), findInfo("List")),
                List.of(arg));
    }

    private ParametricType newSetType(TypeObject arg) {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "Set"), findInfo("Set")),
                List.of(arg));
    }

    private ParametricType newArrayType(TypeObject arg) {
        return new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "Array"), findInfo("Array")),
                List.of(arg));
    }

    private ParametricType newCollectionType(ComprehensionNode.Kind kind, TypeObject element) {
        return switch (kind) {
            case LIST -> newListType(element);
            case SET -> newSetType(element);
        };
    }

    private ParametricType newCollectionType(ComprehensionNode.GeneratorClause clause, TypeObject element) {
        return switch (clause.kind) {
            case LIST -> newListType(element);
            case SET -> newSetType(element);
            case ARRAY -> newArrayType(element);
        };
    }

    private ParametricType newCollectionType(ComprehensionNode.TupleGeneratorClause clause, TypeObject element) {
        return switch (clause.kind) {
            case LIST -> newListType(element);
            case SET -> newSetType(element);
            case ARRAY -> newArrayType(element);
        };
    }

    public Typing typingAccept(Node node) {
        node.accept(this);
        return this.typingStack.pop();
    }

    private void returnNode(Typing value) {
        this.typingStack.push(value);
    }

    private void na() {
        throw new RuntimeException("N/A. Todo: statements");
    }

    @Override
    public void visit(ApplicationNode node) {

        // Create the result typing. Its type is a variable
        // After unification the type variable will be the desired type.
        TypeObject resultType = new TypeVar();
        Typing typing = new Typing(resultType);

        // Infer the argument's typings. Keep the types and
        // add the contraints to the result typing.
        List<TypeObject> argTypes = new ArrayList<TypeObject>();
        for (ExpressionNode arg : node.arguments) {
            Typing argTyping = typingAccept(arg);
            argTypes.add(argTyping.type());
            typing.addConstraintsAndAssumptions(argTyping);
        }

        // The nmode product is special. It requires that the type
        // is known (no variables) because it needs to manipulate indices.
        if (node.hasName("nmode")) {

            if (node.arguments.size() != 3) {

                throw new PacioliException(node.location(),
                        "N-mode got %s arguments, expects 3 (a tensor, an integer and a matrix)",
                        node.arguments.size());
            }

            Integer n;

            // Try to get the n parameter
            try {
                ConstNode nNode = (ConstNode) node.arguments.get(1);
                n = Integer.valueOf(nNode.valueString());
            } catch (Exception ex) {
                throw new PacioliException(node.arguments.get(1).location(),
                        "Second argument of nmode must be a number");
            }

            String message = String.format("During inference %s\nthe inferred type must follow the nmode rules",
                    node.sourceDescription());

            typing.addNModeConstraint(resultType,
                    argTypes.get(0),
                    n,
                    argTypes.get(2),
                    node,
                    message);

            // try {

            // // The parameters of nmode
            // MatrixType tensorType;
            // Integer n;
            // MatrixType matrixType;

            // // Try to get the n parameter
            // try {
            // ConstNode nNode = (ConstNode) node.arguments.get(1);
            // n = new Integer(nNode.valueString());
            // } catch (Exception ex) {
            // throw new PacioliException(node.arguments.get(1).location(),
            // "Second argument of nmode must be a number");
            // }

            // // Try to get the type of the tensor parameter
            // ExpressionNode tensorNode = node.arguments.get(0);
            // try {
            // Typing tensorTyping = typingAccept(tensorNode);
            // TypeObject tensorPacioliType = tensorTyping.solve(false);
            // tensorType = (MatrixType) tensorPacioliType;
            // } catch (Exception ex) {
            // throw new PacioliException(tensorNode.location(),
            // "First argument of nmode must have a valid matrix type: %s",
            // ex.getMessage());
            // }

            // // Try to get the type of the matrix parameter
            // try {
            // Typing matrixTyping = typingAccept(node.arguments.get(2));
            // TypeObject matrixPacioliType = matrixTyping.solve(false);
            // matrixType = (MatrixType) matrixPacioliType;
            // } catch (Exception ex) {
            // throw new PacioliException(node.arguments.get(2).location(),
            // "Third argument of nmode must be a valid matrix type");
            // }

            // // Determine the shape of the row dimension
            // List<Integer> shape = new ArrayList<Integer>();
            // for (int i = 0; i < tensorType.rowDimension().width(); i++) {
            // Optional<IndexSetDefinition> def =
            // tensorType.rowDimension().nthIndexSetInfo(i).definition();
            // if (def.isPresent()) {
            // shape.add(def.get().items().size());
            // } else {
            // new PacioliException(node.arguments.get(0).location(),
            // "Index set %s has no known size", i);
            // }
            // }

            // // Remember the shape for the code generators
            // node.nmodeShape = shape;

            // // Call MatrixType nmode on the found types and require that the
            // // result equals the outcome
            // String message = String.format("During inference %s\nthe inferred type must
            // follow the nmode rules",
            // node.sourceDescription());
            // typing.addConstraint(tensorType.nmode(n, matrixType), resultType, message);

            // } catch (PacioliException ex) {
            // throw new RuntimeException("Invalid nmode application", ex);
            // } catch (Exception ex) {
            // throw new RuntimeException("Invalid nmode application",
            // new PacioliException(node.location(), ex.getMessage()));
            // }

        } else {

            // Infer the typing of the function. Add its contraints
            // to the result typing.
            Typing funTyping = typingAccept(node.function);
            typing.addConstraintsAndAssumptions(funTyping);

            // Create a function type from the argument types to the type variable
            // that was put in the result type.
            TypeObject funType = new FunctionType(newTupleType(argTypes), resultType);

            // Add the unification contraint that function type must equal the derived
            // function type.
            String message = String.format("During inference %s\nthe inferred type must match known types",
                    node.sourceDescription());
            typing.addConstraint(funType, funTyping.type(), message, node.location());

        }

        // Return the result typing
        returnNode(typing);

    }

    @Override
    public void visit(AssignmentNode node) {
        Typing valueTyping = typingAccept(node.value);
        Typing typing = new Typing(newVoidType());
        typing.addConstraintsAndAssumptions(valueTyping);
        typing.addConstraint(node.var.info().localType(), valueTyping.type(),
                "assigned variable must have proper type", node.location());
        returnNode(typing);
    }

    @Override
    public void visit(BranchNode node) {

        // Infer the part's typings
        Typing testTyping = typingAccept(node.test);
        Typing posTyping = typingAccept(node.positive);
        Typing negTyping = typingAccept(node.negative);

        // Create a typing for the branch using the positive part's type
        Typing typing = new Typing(posTyping.type());

        // Add the contstraints from the parts to the branch's typing
        typing.addConstraintsAndAssumptions(testTyping);
        typing.addConstraintsAndAssumptions(posTyping);
        typing.addConstraintsAndAssumptions(negTyping);

        // Add the constraint that the test must be Boolean
        typing.addConstraint(testTyping.type(), newBooleType(), String
                .format("While infering the type of\n%s\nthe test of an if must be Boolean", node.sourceDescription()),
                node.location());

        // Add the constraint that the positive and the negative branch must have the
        // same type
        typing.addConstraint(posTyping.type(), negTyping.type(),
                String.format("While infering the type of\n%s\nthe branches of an if must have the same type",
                        node.sourceDescription()),
                node.location());

        returnNode(typing);
    }

    @Override
    public void visit(ConstNode node) {

        // Todo: handle this properly
        if (node.valueString().equals("true") || node.valueString().equals("false")) {
            returnNode(new Typing(newBooleType()));
        } else {
            returnNode(new Typing(new MatrixType()));
        }
    }

    @Override
    public void visit(ConversionNode node) {
        // Should the true arg be based on the local property?. Remove the argument!!!!
        // Is/should be solved during resolve.
        returnNode(new Typing(node.typeNode.evalType()));
    }

    @Override
    public void visit(IdentifierNode node) {

        ValueInfo info = node.info();

        if (info.declaredType().isPresent()) {
            returnNode(new Typing(
                    info.declaredType().get().evalType().instantiate()
                            .reduce(i -> i.isFromFile(node.location().file()))));
        } else {
            returnNode(new Typing(info.localType().instantiate()));
        }
    }

    @Override
    public void visit(IfStatementNode node) {

        // The typing to return
        Typing typing = new Typing(newVoidType());

        // The main clause
        addIfStatementConstraints(typing, node.getMainCase());

        for (IfStatementNode.Case ohterCase : node.getOtherCases()) {
            addIfStatementConstraints(typing, ohterCase);
        }

        returnNode(typing);
    }

    private void addIfStatementConstraints(Typing typing, IfStatementNode.Case ifCase) {
        ExpressionNode condition = ifCase.condition();
        SequenceNode body = ifCase.body();

        Typing mainCondTyping = typingAccept(condition);
        Typing mainBodyTyping = typingAccept(body);

        typing.addConstraintsAndAssumptions(mainCondTyping);
        typing.addConstraintsAndAssumptions(mainBodyTyping);

        typing.addConstraint(mainCondTyping.type(), newBooleType(), String
                .format("While infering the type of\n%s\nthe test of an if must be Boolean",
                        condition.location().description()),
                condition.location());
        typing.addConstraint(mainBodyTyping.type(), newVoidType(),
                String.format("While infering the type of\n%s\nthe then branche of an if must be a statement",
                        body.sourceDescription()),
                body.location());
    }

    @Override
    public void visit(KeyNode node) {

        // Create a list of type identifiers for all the key's dimensions
        List<TypeIdentifier> typeIds = new ArrayList<TypeIdentifier>();
        List<IndexSetInfo> typeInfos = new ArrayList<IndexSetInfo>();
        for (int i = 0; i < node.width(); i++) {
            IndexSetInfo info = node.getInfo(i);
            typeIds.add(new TypeIdentifier(info.generalInfo().module(), node.indexSets.get(i).name()));
            typeInfos.add(info);
        }

        // Create a typing with an index type from the type identifies.
        returnNode(new Typing(new IndexList(typeIds, typeInfos)));
    }

    @Override
    public void visit(ForNode node) {

        String varName = node.var.name();

        // Create a fresh type variable for the loop variable
        TypeObject varType = new TypeVar(node.valueTable().freshSymbolName());

        node.storeType(varName, varType);

        // Recuse on the items and body
        Typing itemsTyping = typingAccept(node.items);
        Typing bodyTyping = typingAccept(node.body);

        // Create a typing for the ForNode
        Typing typing = new Typing(newVoidType());

        // Add the contrains from the items recursion
        typing.addConstraintsAndAssumptions(itemsTyping);

        String kind = node.kind.equals(Kind.LIST) ? "List" : (node.kind.equals(Kind.SET) ? "Set" : "Array");

        var itemsType = new ParametricType(
                null,
                new OperatorConst(new TypeIdentifier("base", kind), findInfo(kind)),
                List.of(varType));
        typing.addConstraint(itemsType, itemsTyping.type(),
                "the variables in a for loop must match the traversed items", node.location());

        typing.addConstraint(bodyTyping.type(), newVoidType(),
                "the body of a for loop must be a statement", node.location());

        // Add the contrains from the body recursion
        typing.addConstraints(bodyTyping);

        for (String name : bodyTyping.assumedNames()) {
            ValueInfo info = node.pacioliTable().values().lookup(name);

            if (varName.equals(name)) {
                for (TypeVar var : bodyTyping.assumptions(name)) {
                    typing.addConstraint(var, info.localType(),
                            String.format("During type inference in %s\nLambda var %s must have the proper type",
                                    node.sourceDescription(),
                                    name),
                            node.location());
                }
            } else {
                for (TypeVar var : bodyTyping.assumptions(name)) {
                    typing.addAssumption(name, var);
                }
            }
        }

        returnNode(typing);

    }

    @Override
    public void visit(ForTupleNode node) {

        // A list for the argument types
        List<TypeObject> argTypes = new ArrayList<TypeObject>();

        List<String> argNames = new ArrayList<>();

        for (IdentifierNode arg : node.vars) {
            argNames.add(arg.name());
        }

        for (String arg : argNames) {

            // Create the type variable and add it to the list
            String freshName = node.valueTable().freshSymbolName();
            TypeObject freshType = new TypeVar(freshName);
            argTypes.add(freshType);

            // Also store the type in the for node's symbol table
            ValueInfo info = node.valueTable().lookup(arg);
            info.setinferredType(freshType);

        }

        Typing itemsTyping = typingAccept(node.items);
        Typing bodyTyping = typingAccept(node.body);

        Typing typing = new Typing(newVoidType());

        typing.addConstraintsAndAssumptions(itemsTyping);

        String kind = node.kind.equals(Kind.LIST) ? "List" : (node.kind.equals(Kind.SET) ? "Set" : "Array");

        var itemsType = new ParametricType(
                null,
                new OperatorConst(new TypeIdentifier("base", kind), findInfo(kind)),
                List.of(newTupleType(argTypes)));
        typing.addConstraint(itemsType, itemsTyping.type(),
                "the variables in a for loop must match the list items", node.location());

        typing.addConstraint(bodyTyping.type(), newVoidType(),
                "the body of a for loop must be a statement", node.location());

        typing.addConstraints(bodyTyping);

        for (String name : bodyTyping.assumedNames()) {
            ValueInfo info = node.valueTable().lookup(name);
            if (argNames.contains(name)) {
                for (TypeVar var : bodyTyping.assumptions(name)) {
                    typing.addConstraint(var, info.localType(),
                            String.format("During type inference in %s\nLambda var %s must have the proper type",
                                    node.sourceDescription(),
                                    name),
                            node.location());
                }
            } else {
                for (TypeVar var : bodyTyping.assumptions(name)) {
                    typing.addAssumption(name, var);
                }
            }
        }

        returnNode(typing);

    }

    @Override
    public void visit(LambdaNode node) {

        // A list for the argument types
        List<TypeObject> argTypes = new ArrayList<TypeObject>();

        for (String arg : node.arguments) {

            // Create the type variable and add it to the list
            String freshName = node.pacioliTable().values().freshSymbolName();
            TypeObject freshType = new TypeVar(freshName);
            argTypes.add(freshType);

            // Also store the type in the lambda's symbol table
            node.storeType(arg, freshType);
        }

        // Infer the body's typing
        Typing bodyTyping = typingAccept(node.expression);

        // Create a typing for the lambda and add the constraints from the body's
        // inference
        Typing typing = node.varArgs
                ? new Typing(new FunctionType(argTypes.get(0), bodyTyping.type()))
                : new Typing(new FunctionType(newTupleType(argTypes), bodyTyping.type()));
        typing.addConstraints(bodyTyping);

        for (String name : bodyTyping.assumedNames()) {
            ValueInfo info = node.pacioliTable().values().lookup(name);
            if (node.arguments.contains(name)) {
                for (TypeVar var : bodyTyping.assumptions(name)) {
                    typing.addConstraint(var, info.localType(),
                            String.format("During type inference in %s\nLambda var %s must have the proper type",
                                    node.sourceDescription(),
                                    name),
                            node.location());
                }
            } else {
                for (TypeVar var : bodyTyping.assumptions(name)) {
                    typing.addAssumption(name, var);
                }
            }
        }

        returnNode(typing);
    }

    @Override
    public void visit(LetNode node) {
        if (node.binding instanceof LetBindingNode) {

            Set<Var> freeVars = new HashSet<Var>();

            for (ValueInfo inf : Node.freeVars(node, node.pacioliTable().values())) {
                if (inf.isMonomorphic()) {
                    if (inf.inferredType().isEmpty()) {
                        throw new PacioliException(node.location(), "no type for " + inf.name());
                    }
                    TypeObject varType = inf.inferredType().get();
                    // This assert fails for web_components.pacioli. Was this error introduced
                    // when lowering was added? Was there a change in desugaring for LetNodes?
                    // assert (varType instanceof TypeVar);
                    // freeVars.add((TypeVar) varType);

                    // To see where it goes wrong
                    // if (!(varType instanceof TypeVar)) {
                    // throw new PacioliException(inf.location(), "not a typevar: %s :: %s",
                    // inf.name(),
                    // inf.inferredType().get().pretty());
                    // }

                    // Hack to avoid the assert. TODO: check that it is safe to do this!!!
                    if (varType instanceof TypeVar) {
                        freeVars.add((TypeVar) varType);
                    }
                }
            }

            // This typing collects the constraints from the bindings
            TypeObject tmpType = new TypeVar();
            Typing tmpTyping = new Typing(tmpType);

            List<String> vars = new ArrayList<String>();

            // Fill the types in the symbol table before the body's type
            // is inferred to make the variable types available.
            // assert (node.binding instanceof LetBindingNode);

            LetBindingNode letBinding = (LetBindingNode) node.binding;
            vars.add(letBinding.var);
            Typing bindingTyping = typingAccept(letBinding.value);
            tmpTyping.addConstraintsAndAssumptions(bindingTyping);
            ValueInfo binfo = node.pacioliTable().values().lookup(letBinding.var);
            binfo.setinferredType(bindingTyping.type());

            // Infer the body's typing
            Typing bodyTyping = typingAccept(node.body);

            Typing resultTyping = new Typing(bodyTyping.type());

            // Could also add a constraint that resultType equals bodyType. See
            // what gives better debug messages.
            resultTyping.addConstraintsAndAssumptions(tmpTyping);
            resultTyping.addConstraints(bodyTyping);

            for (String name : bodyTyping.assumedNames()) {
                ValueInfo info = node.pacioliTable().values().lookup(name);
                if (vars.contains(name)) {
                    for (TypeVar var : bodyTyping.assumptions(name)) {
                        resultTyping.addInstanceConstraint(var, info.localType(), freeVars,
                                String.format("During type inference in %s\nLet var %s must have the proper type",
                                        node.sourceDescription(),
                                        name),
                                node.location());
                    }
                } else {
                    for (TypeVar var : bodyTyping.assumptions(name)) {
                        resultTyping.addAssumption(name, var);
                    }
                }
            }

            returnNode(resultTyping);

        } else if (node.binding instanceof LetTupleBindingNode letBinding) {

            // A list for the argument types
            List<TypeObject> argTypes = new ArrayList<TypeObject>();

            for (IdentifierNode var : letBinding.vars) {
                String varName = var.name();

                // Create the type variable and add it to the list
                String freshName = node.pacioliTable().values().freshSymbolName();
                TypeObject freshType = new TypeVar(freshName);
                argTypes.add(freshType);

                // Also store the type in the lambda's symbol table
                ValueInfo info = node.pacioliTable().values().lookup(varName);
                if (info.inferredType().isPresent()) {
                    System.out.println("hu");
                }
                info.setinferredType(freshType);

            }

            // Create a typing for the tuple
            Typing bindingTyping = typingAccept(letBinding.value);

            // Infer the body's typing
            Typing typing = typingAccept(node.body);

            typing.addConstraint(bindingTyping.type(), newTupleType(argTypes),
                    String.format("During type inference in %s\nTuple vars must have the proper type",
                            node.sourceDescription()),
                    node.location());

            typing.addConstraints(bindingTyping);

            // Is this needed? Was copied from LambdaNode
            // for (String name : typing.assumedNames()) {
            // ValueInfo info = node.table.lookup(name);
            // if (node.arguments.contains(name)) {
            // for (TypeVar var : typing.assumptions(name)) {
            // typing.addConstraint(var, info.localType(),
            // String.format("During type inference in %s\nLambda var %s must have the
            // proper type",
            // node.sourceDescription(),
            // name),
            // node.location());
            // }
            // } else {
            // for (TypeVar var : typing.assumptions(name)) {
            // typing.addAssumption(name, var);
            // }
            // }
            // }

            returnNode(typing);
        } else {
            throw new RuntimeException("should be desugared");
        }
    }

    @Override
    public void visit(LetBindingNode node) {
        // returnNode(typingAccept(node.value));
        throw new RuntimeException("not used");
    }

    @Override
    public void visit(LetTupleBindingNode node) {
        // node.value.accept(this);
        throw new RuntimeException("not used");
    }

    @Override
    public void visit(LetFunctionBindingNode node) {
        node.body.accept(this);
        throw new RuntimeException("obsolete");
    }

    @Override
    public void visit(MatrixLiteralNode node) {

        // Evaluate the node's type node
        TypeObject type = node.typeNode.evalType();

        assert (type != null);

        // Create a typing from the type
        returnNode(new Typing(type));
    }

    @Override
    public void visit(MatrixTypeNode node) {

        // Evaluate the node's type node
        TypeObject type = node.typeNode.evalType();

        assert (type != null);

        // Create a typing from the type
        returnNode(new Typing(type));
    }

    @Override
    public void visit(ProjectionNode projectionNode) {
        na();

    }

    @Override
    public void visit(ReturnNode node) {

        // Recur
        Typing valueTyping = typingAccept(node.value);

        // The return itself is of type void. The result type of the entire statement
        // is contrained to the type of the expression.
        Typing typing = new Typing(newVoidType());
        typing.addConstraintsAndAssumptions(valueTyping);
        typing.addConstraint(node.resultInfo.localType(), valueTyping.type(),
                "the types of returned values must agree", node.location());

        returnNode(typing);
    }

    @Override
    public void visit(ReturnVoidNode node) {
        Typing typing = new Typing(newVoidType());
        typing.addConstraint(node.resultInfo.localType(), typing.type(),
                "a void statement, no value is returned", node.location());
        returnNode(typing);
    }

    @Override
    public void visit(SequenceNode node) {
        TypeObject voidType = newVoidType();
        Typing typing = new Typing(voidType);
        for (ExpressionNode item : node.items) {
            Typing itemTyping = typingAccept(item);
            typing.addConstraint(voidType, itemTyping.type(), "A statement must have type Void()", node.location());
            typing.addConstraintsAndAssumptions(itemTyping);
        }
        returnNode(typing);
    }

    @Override
    public void visit(StatementNode node) {

        TypeObject resultType = new TypeVar();

        ValueInfo resultInfo = node.getResultInfo();
        resultInfo.setinferredType(resultType);

        TypeObject voidType = newVoidType();
        Typing typing = new Typing(resultType);

        Set<String> localNames = node.body.locallyAssignedNames();
        for (String name : localNames) {
            ValueInfo info = node.valueTable().lookup(name);
            var var = new TypeVar();
            info.setinferredType(var);

            var shadowed = node.shadowed.lookup(info.name());
            if (shadowed != null) {
                typing.addAssumption(info.name(), var);
            }
        }

        Typing itemTyping = typingAccept(node.body);

        String stMessage = String.format("During inference %s\na statement must have type Void()",
                node.sourceDescription());
        typing.addConstraint(voidType, itemTyping.type(), stMessage, node.location());

        if (node.isVoid()) {
            typing.addConstraint(voidType, resultType, stMessage, node.location());
        }

        typing.addConstraints(itemTyping);

        for (String name : itemTyping.assumedNames()) {
            ValueInfo info = node.valueTable().lookup(name);
            if (localNames.contains(name)) {
                for (TypeVar var : itemTyping.assumptions(name)) {
                    String message = String.format(
                            "During inference %s\nthe inferred parameter type must match the argument",
                            info.location().description());
                    typing.addConstraint(var, info.localType(), message, info.location());
                }
            } else {
                for (TypeVar var : itemTyping.assumptions(name)) {
                    typing.addAssumption(name, var);
                }
            }
        }

        returnNode(typing);
    }

    @Override
    public void visit(StringNode stringNode) {

        // Return a typing with type string
        returnNode(new Typing(newStringType()));
    }

    @Override
    public void visit(TupleAssignmentNode node) {

        List<TypeObject> varTypes = new ArrayList<TypeObject>();
        for (IdentifierNode var : node.vars) {
            varTypes.add(var.info().localType());
        }
        TypeObject tupleType = newTupleType(varTypes);

        TypeObject voidType = newVoidType();
        Typing tupleTyping = typingAccept(node.tuple);
        Typing typing = new Typing(voidType);
        typing.addConstraintsAndAssumptions(tupleTyping);
        typing.addConstraint(tupleType, tupleTyping.type(),
                "assigned variable must have proper type", node.location());
        returnNode(typing);
    }

    @Override
    public void visit(WhileNode node) {
        Typing testTyping = typingAccept(node.test);
        Typing bodyTyping = typingAccept(node.body);

        Typing typing = new Typing(newVoidType());
        typing.addConstraintsAndAssumptions(testTyping);
        typing.addConstraintsAndAssumptions(bodyTyping);
        typing.addConstraint(testTyping.type(), newBooleType(),
                "the test of a while must be boolean", node.location());
        typing.addConstraint(bodyTyping.type(), newVoidType(),
                "the body of a while must be a statement", node.location());
        returnNode(typing);

    }

    @Override
    public void visit(DataDefinitionNode node) {
        // Should the true arg be based on the local property?. Remove the argument!!!!
        // Is/should be solved during resolve.
        returnNode(new Typing(
                new ParametricType(null, new OperatorConst(new TypeIdentifier("base", "Data"), findInfo("Data")),
                        List.of(node.declaredType.evalType()))));

        // returnNode(new Typing(node.type().evalType()));
    }

    @Override
    public void visit(DataQueryNode node) {
        var body = node.source.info().definition();
        if (body.isPresent()) {
            if (body.get().body instanceof DataDefinitionNode b) {
                // TODO: create proper type from this source type and the query
                returnNode(new Typing(b.declaredType.evalType()));
            } else {
                throw new PacioliException(node.location(), "No data body in query");
            }
        } else {
            throw new PacioliException(node.location(), "No body in query");
        }
    }

    @Override
    public void visit(ListLiteralNode node) {

        TypeObject resultType = new TypeVar();

        Typing typing = new Typing(newListType(resultType));

        for (ExpressionNode element : node.elements) {
            Typing elementTyping = typingAccept(element);
            typing.addConstraint(
                    resultType,
                    elementTyping.type(), "All list elements must have the same type",
                    node.location());
            typing.addConstraintsAndAssumptions(elementTyping);
        }

        returnNode(typing);
    }

    @Override
    public void visit(SetLiteralNode node) {

        TypeObject resultType = new TypeVar();

        Typing typing = new Typing(newSetType(resultType));

        for (ExpressionNode element : node.elements) {
            Typing elementTyping = typingAccept(element);
            typing.addConstraint(
                    resultType,
                    elementTyping.type(), "All set elements must have the same type",
                    node.location());
            typing.addConstraintsAndAssumptions(elementTyping);
        }

        returnNode(typing);
    }

    @Override
    public void visit(ComprehensionNode node) {

        if (node.hasOperator()) {
            throw new UnsupportedOperationException("Comprehension op must have been desugared!");
        }

        // Create a typing for the comprehension. The constraints from type inference of
        // the clauses are collected in this comprehension typing.
        TypeObject elementType = new TypeVar();
        TypeObject collectionType = newCollectionType(node.kind, elementType);
        Typing typing = new Typing(collectionType);

        for (ComprehensionNode.Clause clause : node.clauses) {
            if (clause instanceof ComprehensionNode.GeneratorClause generator) {
                Typing bodyTyping = typingAccept(generator.expression);

                TypeVar var = setFreshVariableType(generator.valueTable(), generator.varName());

                TypeObject varType = newCollectionType(generator, var);

                typing.addConstraints(bodyTyping);

                typing.addConstraint(varType, bodyTyping.type(),
                        "The generator source must have the proper collection type", generator.location());

            } else if (clause instanceof ComprehensionNode.TupleGeneratorClause generator) {
                Typing bodyTyping = typingAccept(generator.expression);

                List<TypeObject> itemTypes = new ArrayList<>();

                for (String name : generator.varNames()) {
                    TypeVar var = setFreshVariableType(generator.valueTable(), name);
                    itemTypes.add(var);
                }

                TypeObject varsType = newCollectionType(generator, newTupleType(itemTypes));

                typing.addConstraints(bodyTyping);

                typing.addConstraint(varsType, bodyTyping.type(),
                        "The tuple generator source must have the proper list type", generator.location());

            } else if (clause instanceof ComprehensionNode.FilterClause filter) {
                Typing filterTyping = typingAccept(filter.expression);

                typing.addConstraints(filterTyping);

                typing.addConstraint(filterTyping.type(), newBooleType(),
                        "A comprehension filter must be Boolean", filter.location());

            } else if (clause instanceof ComprehensionNode.AssignmentClause assignment) {
                Typing valueTyping = typingAccept(assignment.value);

                TypeVar var = setFreshVariableType(assignment.valueTable(), assignment.varName());

                typing.addConstraints(valueTyping);

                typing.addConstraint(valueTyping.type(), var,
                        "A comprehension assignment variable must have correct type", assignment.location());

            } else if (clause instanceof ComprehensionNode.TupleAssignmentClause assignment) {
                Typing bodyTyping = typingAccept(assignment.value);

                List<TypeObject> itemTypes = new ArrayList<>();
                for (String name : assignment.varNames()) {
                    itemTypes.add(setFreshVariableType(assignment.valueTable(), name));
                }

                TypeObject varsType = newTupleType(itemTypes);

                typing.addConstraints(bodyTyping);

                typing.addConstraint(varsType, bodyTyping.type(),
                        "The tuple assignment source must have the proper list type", assignment.location());
            }
        }

        Typing expressionTyping = typingAccept(node.expression);

        typing.addConstraints(expressionTyping);

        typing.addConstraint(elementType, expressionTyping.type(),
                "The comprehension expression must have the element type", node.expression.location());

        returnNode(typing);
    }

    @Override
    public void visit(RecordDefinition node) {
        node.type.evalType();
        for (RecordDefinition.FieldDefinition field : node.fields) {
            field.type.evalType();
        }
    }

    private TypeVar setFreshVariableType(SymbolTable<ValueInfo> table, String name) {
        // Create the type variable and add it to the list
        String freshName = table.freshSymbolName();
        TypeVar freshType = new TypeVar(freshName);

        // Also store the type in the lambda's symbol table
        ValueInfo info = table.lookup(name);
        if (info.inferredType().isPresent()) {
            throw new PacioliException(info.location(), "%s alread has type", name);
        }
        info.setinferredType(freshType);

        return freshType;
    }
}
