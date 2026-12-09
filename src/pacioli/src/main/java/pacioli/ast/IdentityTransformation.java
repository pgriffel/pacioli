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

package pacioli.ast;

import java.util.ArrayList;
import java.util.List;
import java.util.Stack;

import pacioli.Pacioli;
import pacioli.ast.definition.AliasDefinition;
import pacioli.ast.definition.ClassDefinition;
import pacioli.ast.definition.Declaration;
import pacioli.ast.definition.Definition;
import pacioli.ast.definition.Documentation;
import pacioli.ast.definition.IndexSetDefinition;
import pacioli.ast.definition.InstanceDefinition;
import pacioli.ast.definition.MultiDeclaration;
import pacioli.ast.definition.Toplevel;
import pacioli.ast.definition.TypeAssertion;
import pacioli.ast.definition.TypeDefinition;
import pacioli.ast.definition.UnitDefinition;
import pacioli.ast.definition.UnitVectorDefinition;
import pacioli.ast.definition.ValueDefinition;
import pacioli.ast.definition.ValueEquation;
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
import pacioli.ast.expression.IdListNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IfStatementNode;
import pacioli.ast.expression.KeyNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetBindingNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.LetNode.BindingNode;
import pacioli.ast.expression.ListLiteralNode;
import pacioli.ast.sugar.ComprehensionNode;
import pacioli.ast.sugar.ComprehensionNode.GeneratorClause;
import pacioli.ast.sugar.ExponentNode;
import pacioli.ast.sugar.LetFunctionBindingNode;
import pacioli.ast.sugar.LetTupleBindingNode;
import pacioli.ast.sugar.RecordDefinition;
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.MatrixTypeNode;
import pacioli.ast.expression.ProjectionNode;
import pacioli.ast.expression.ReturnNode;
import pacioli.ast.expression.ReturnVoidNode;
import pacioli.ast.expression.SequenceNode;
import pacioli.ast.expression.SetLiteralNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.expression.StringNode;
import pacioli.ast.expression.TupleAssignmentNode;
import pacioli.ast.expression.WhileNode;
import pacioli.ast.unit.NumberUnitNode;
import pacioli.ast.unit.UnitIdentifierNode;
import pacioli.ast.unit.UnitNode;
import pacioli.ast.unit.UnitOperationNode;
import pacioli.ast.unit.UnitPowerNode;
import pacioli.types.ast.BangTypeNode;
import pacioli.types.ast.QuantNode;
import pacioli.types.ast.FunctionTypeNode;
import pacioli.types.ast.NumberTypeNode;
import pacioli.types.ast.PrefixUnitTypeNode;
import pacioli.types.ast.SchemaNode;
import pacioli.types.ast.TypeApplicationNode;
import pacioli.types.ast.TypeDivideNode;
import pacioli.types.ast.TypeIdentifierNode;
import pacioli.types.ast.TypeKroneckerNode;
import pacioli.types.ast.TypeMultiplyNode;
import pacioli.types.ast.TypeNode;
import pacioli.types.ast.TypePerNode;
import pacioli.types.ast.TypePowerNode;
import pacioli.types.ast.TypePredicateNode;

public class IdentityTransformation implements Visitor {

    // Dev tool
    private static boolean LOG_CALLS = false;

    private Stack<Node> stack;

    public IdentityTransformation() {
        stack = new Stack<Node>();
    }

    public Node nodeAccept(Node child) {
        Pacioli.logIf(LOG_CALLS, "accept: %s", child.getClass());
        child.accept(this);
        return stack.pop();
    }

    public void returnNode(Node value) {
        Pacioli.logIf(LOG_CALLS, "return: %s", value.getClass());
        stack.push(value);
    }

    public ExpressionNode expAccept(Node child) {
        Node node = nodeAccept(child);
        assert (node instanceof ExpressionNode);
        return (ExpressionNode) node;
    }

    public TypeNode typeAccept(Node child) {
        Node node = nodeAccept(child);
        assert (node instanceof TypeNode);
        return (TypeNode) node;
    }

    public UnitNode unitAccept(Node child) {
        Node node = nodeAccept(child);
        assert (node instanceof UnitNode);
        return (UnitNode) node;
    }

    @Override
    public void visit(ProgramNode program) {

        List<IncludeNode> includes = new ArrayList<>();
        List<ImportNode> imports = new ArrayList<>();
        List<ExportNode> exports = new ArrayList<>();
        List<Definition> defs = new ArrayList<>();

        for (IncludeNode def : program.includes()) {
            Node node = nodeAccept(def);
            assert (node instanceof IncludeNode);
            includes.add((IncludeNode) node);
        }

        for (ImportNode def : program.imports()) {
            Node node = nodeAccept(def);
            assert (node instanceof ImportNode);
            imports.add((ImportNode) node);
        }

        for (ExportNode def : program.exports()) {
            Node node = nodeAccept(def);
            assert (node instanceof ExportNode);
            exports.add((ExportNode) node);
        }

        for (Definition def : program.definitions()) {
            Node node = nodeAccept(def);
            assert (node instanceof Definition);
            defs.add((Definition) node);
        }

        returnNode(new ProgramNode(program.location(), includes, imports, exports, defs));
    }

    @Override
    public void visit(IncludeNode node) {
        returnNode(node);
    }

    @Override
    public void visit(ImportNode node) {
        returnNode(node);
    }

    @Override
    public void visit(ExportNode node) {
        returnNode(node);
    }

    @Override
    public void visit(AliasDefinition node) {
        returnNode(node);
    }

    @Override
    public void visit(Declaration node) {
        returnNode(node.transform(typeAccept(node.typeNode)));
    }

    @Override
    public void visit(IndexSetDefinition node) {
        if (node.isDynamic()) {
            returnNode(new IndexSetDefinition(node.location(), node.id, expAccept(node.body())));
        } else {
            returnNode(new IndexSetDefinition(node.location(), node.id, node.items()));
        }
    }

    @Override
    public void visit(MultiDeclaration node) {
        // throw new RuntimeException("todo");
        returnNode(node);
    }

    @Override
    public void visit(Toplevel node) {
        // returnNode(node);
        returnNode(new Toplevel(node.location(), expAccept(node.body)));
    }

    @Override
    public void visit(TypeDefinition node) {
        List<QuantNode> quantNodes = new ArrayList<>();
        for (QuantNode quantNode : node.quantNodes) {
            quantNodes.add((QuantNode) nodeAccept(quantNode));
        }

        returnNode(new TypeDefinition(node.location(), quantNodes, typeAccept(node.lhs), typeAccept(node.rhs)));
    }

    @Override
    public void visit(UnitDefinition node) {
        if (nodeAccept(node.id) instanceof TypeIdentifierNode id) {
            if (node.body.isPresent()) {
                returnNode(new UnitDefinition(node.location(), id, node.symbol,
                        (UnitNode) nodeAccept(node.body.get())));
            } else {
                returnNode(new UnitDefinition(node.location(), id, node.symbol));
            }
        } else {
            throw new RuntimeException("Expected an IdentifierNode");
        }
        returnNode(node);
    }

    @Override
    public void visit(UnitVectorDefinition node) {
        returnNode(new UnitVectorDefinition(
                node.location(),
                (TypeIdentifierNode) nodeAccept(node.indexSetNode),
                (TypeIdentifierNode) nodeAccept(node.unitNode),
                node.items));
    }

    @Override
    public void visit(ValueDefinition node) {
        returnNode(node.transform(expAccept(node.body)));
    }

    @Override
    public void visit(ClassDefinition node) {
        List<QuantNode> quantNodes = new ArrayList<>();
        for (QuantNode quantNode : node.quantNodes) {
            quantNodes.add((QuantNode) nodeAccept(quantNode));
        }
        List<TypeAssertion> members = new ArrayList<>();
        for (TypeAssertion member : node.members) {
            members.add((TypeAssertion) nodeAccept(member));
        }
        returnNode(new ClassDefinition(node.location(), (TypePredicateNode) nodeAccept(node.predicate), quantNodes,
                members));
    }

    @Override
    public void visit(InstanceDefinition node) {
        List<QuantNode> quantNodes = new ArrayList<>();
        for (QuantNode quantNode : node.quantNodes) {
            quantNodes.add((QuantNode) nodeAccept(quantNode));
        }
        List<ValueEquation> members = new ArrayList<>();
        for (ValueEquation member : node.members) {
            members.add((ValueEquation) nodeAccept(member));
        }
        returnNode(
                new InstanceDefinition(node.location(), (TypePredicateNode) nodeAccept(node.predicate), quantNodes,
                        members));
    }

    @Override
    public void visit(ApplicationNode node) {
        List<ExpressionNode> args = new ArrayList<ExpressionNode>();
        for (ExpressionNode argument : node.arguments) {
            args.add(expAccept(argument));
        }
        returnNode(new ApplicationNode(node, expAccept(node.function), args));
    }

    @Override
    public void visit(AssignmentNode node) {
        returnNode(new AssignmentNode(node, expAccept(node.value)));
    }

    @Override
    public void visit(BranchNode node) {
        returnNode(new BranchNode(node, expAccept(node.test), expAccept(node.positive), expAccept(node.negative)));
    }

    @Override
    public void visit(ConstNode node) {
        // returnValue(new ConstNode(node));
        returnNode(node);
    }

    @Override
    public void visit(ConversionNode node) {
        // returnValue(new ConversionNode(node));
        // returnValue(node);
        returnNode(node.transform(typeAccept(node.typeNode)));
    }

    @Override
    public void visit(IdentifierNode node) {
        // returnValue(new IdentifierNode(node));
        returnNode(node);
    }

    @Override
    public void visit(IfStatementNode node) {
        var main = new IfStatementNode.Case(
                expAccept(node.getMainCase().condition()),
                (SequenceNode) expAccept(node.getMainCase().body()));

        var clauses = node.getOtherCases().stream()
                .map(clause -> new IfStatementNode.Case(
                        expAccept(clause.condition()),
                        (SequenceNode) expAccept(clause.body())))
                .toList();

        var def = node.getDefault().map(seq -> (SequenceNode) expAccept(seq));

        if (def.isPresent()) {
            returnNode(new IfStatementNode(node.location(), main, clauses, def.get()));
        } else {
            returnNode(new IfStatementNode(node.location(), main, clauses));
        }
    }

    @Override
    public void visit(KeyNode node) {

        List<TypeIdentifierNode> transformedIndexSets = new ArrayList<>();
        for (TypeIdentifierNode id : node.indexSets) {
            Node accepted = nodeAccept(id);
            assert (accepted instanceof TypeIdentifierNode);
            transformedIndexSets.add((TypeIdentifierNode) accepted);
        }

        returnNode(new KeyNode(node.location(), transformedIndexSets, node.keys));
    }

    @Override
    public void visit(LambdaNode node) {
        returnNode(new LambdaNode(node, expAccept(node.expression)));
    }

    @Override
    public void visit(MatrixLiteralNode node) {
        // returnValue(new MatrixLiteralNode(node));
        // returnNode(node);
        returnNode(node.withTypeNode(typeAccept(node.typeNode)));
    }

    @Override
    public void visit(MatrixTypeNode node) {
        // throw new RuntimeException("todo");
        // returnValue(node);
        // returnNode(node);
        TypeNode yo = typeAccept(node.typeNode);
        assert (yo != null);
        MatrixTypeNode copy = new MatrixTypeNode(node.location(), typeAccept(node.typeNode));
        copy.rowDim = node.rowDim;
        copy.columnDim = node.columnDim;
        returnNode(copy);
    }

    @Override
    public void visit(ProjectionNode node) {
        returnNode(node);
        throw new RuntimeException("todo");
    }

    @Override
    public void visit(ReturnNode node) {
        ReturnNode transformed = (ReturnNode) node.transform(expAccept(node.value));
        transformed.resultInfo = node.resultInfo;
        returnNode(transformed);
    }

    @Override
    public void visit(ReturnVoidNode node) {
        returnNode(node);
    }

    @Override
    public void visit(SequenceNode node) {
        List<ExpressionNode> items = new ArrayList<ExpressionNode>();
        for (ExpressionNode item : node.items) {
            items.add(expAccept(item));
        }
        returnNode(node.transform(items));
    }

    @Override
    public void visit(StatementNode node) {
        StatementNode statement = new StatementNode(node.location(), (SequenceNode) expAccept(node.body));
        statement.table = node.table;
        statement.resultInfo = node.resultInfo;
        statement.shadowed = node.shadowed;
        statement.isVoid = node.isVoid;
        returnNode(statement);
    }

    @Override
    public void visit(StringNode node) {
        returnNode(node);
    }

    @Override
    public void visit(TupleAssignmentNode node) {

        returnNode(new TupleAssignmentNode(node, expAccept(node.tuple)));
        // returnNode(node.transform(this));
        // throw new RuntimeException("todo");
    }

    @Override
    public void visit(WhileNode node) {
        returnNode(node.transform(expAccept(node.test), expAccept(node.body)));
    }

    @Override
    public void visit(ForNode node) {
        ForNode forNode = node.transform(node.var, expAccept(node.items), expAccept(node.body));
        forNode.table = node.table;
        forNode.lambdaBody = expAccept(node.lambdaBody);
        returnNode(forNode);
    }

    @Override
    public void visit(ForTupleNode node) {
        ForTupleNode forNode = node.transform(node.vars, expAccept(node.items), expAccept(node.body));
        forNode.table = node.table;
        forNode.lambdaBody = expAccept(node.lambdaBody);
        returnNode(forNode);
    }

    @Override
    public void visit(BangTypeNode node) {
        returnNode(node);
    }

    @Override
    public void visit(FunctionTypeNode node) {
        returnNode(node.transform(typeAccept(node.domain), typeAccept(node.range)));
    }

    @Override
    public void visit(NumberTypeNode node) {
        returnNode(node);
    }

    @Override
    public void visit(SchemaNode node) {
        returnNode(node.transform(typeAccept(node.type)));
    }

    @Override
    public void visit(TypeApplicationNode node) {
        List<TypeNode> args = new ArrayList<TypeNode>();
        for (TypeNode arg : node.args) {
            args.add(typeAccept(arg));
        }
        returnNode(node.transform(node.op, args));
    }

    @Override
    public void visit(TypeIdentifierNode node) {
        returnNode(node);
    }

    @Override
    public void visit(TypePowerNode node) {
        returnNode(node.transform(typeAccept(node.base)));
    }

    @Override
    public void visit(PrefixUnitTypeNode node) {
        returnNode(node);
    }

    @Override
    public void visit(TypeMultiplyNode node) {
        returnNode(node.transform(typeAccept(node.left), typeAccept(node.right)));
    }

    @Override
    public void visit(TypeDivideNode node) {
        returnNode(node.transform(typeAccept(node.left), typeAccept(node.right)));

    }

    @Override
    public void visit(TypeKroneckerNode node) {
        returnNode(node.transform(typeAccept(node.left), typeAccept(node.right)));
    }

    @Override
    public void visit(TypePerNode node) {
        returnNode(node.transform(typeAccept(node.left), typeAccept(node.right)));
    }

    @Override
    public void visit(NumberUnitNode node) {
        returnNode(node);
    }

    @Override
    public void visit(UnitIdentifierNode node) {
        if (nodeAccept(node.name) instanceof TypeIdentifierNode id) {
            var copy = new UnitIdentifierNode(node.location(), node.prefix, id);
            copy.info = node.info;
            returnNode(copy);
        } else {
            throw new RuntimeException("expected a TypeIdentifierNode");
        }
    }

    @Override
    public void visit(UnitOperationNode node) {
        returnNode(node.transform(unitAccept(node.left), unitAccept(node.right)));
    }

    @Override
    public void visit(UnitPowerNode node) {
        returnNode(node.transform(unitAccept(node.base)));
    }

    @Override
    public void visit(LetNode node) {
        Node accepted = nodeAccept(node.binding);
        assert (accepted instanceof BindingNode);
        returnNode(node.transform((BindingNode) accepted, expAccept(node.body)));
    }

    @Override
    public void visit(LetBindingNode node) {
        returnNode(node.transform(expAccept(node.value)));
    }

    @Override
    public void visit(LetTupleBindingNode node) {
        returnNode(node.transform(expAccept(node.value)));
    }

    @Override
    public void visit(LetFunctionBindingNode node) {
        returnNode(node.transform(expAccept(node.body)));
    }

    @Override
    public void visit(IdListNode node) {
        List<IdentifierNode> ids = new ArrayList<IdentifierNode>();
        for (IdentifierNode id : node.ids) {
            Node visited = nodeAccept(id);
            assert (visited instanceof IdentifierNode);
            ids.add((IdentifierNode) id);
        }
        returnNode(new IdListNode(node.location(), ids));
    }

    @Override
    public void visit(Documentation node) {
        returnNode(node.transform(expAccept(node.body)));
    }

    @Override
    public void accept(ValueEquation node) {
        returnNode(new ValueEquation(node.location(), (IdentifierNode) nodeAccept(node.id), expAccept(node.body)));
    }

    @Override
    public void accept(TypeAssertion node) {

        // Visit the id
        IdentifierNode id = (IdentifierNode) nodeAccept(node.id);

        // Visit the type variables
        List<QuantNode> quantNodes = new ArrayList<>();
        for (QuantNode quantNode : node.quantNodes) {
            quantNodes.add((QuantNode) nodeAccept(quantNode));
        }

        // Visit the type
        TypeNode type = (TypeNode) nodeAccept(node.type);

        // Create the transformed node
        returnNode(new TypeAssertion(node.location(), id, quantNodes, type));
    }

    @Override
    public void accept(QuantNode node) {
        List<TypeIdentifierNode> ids = new ArrayList<>();
        for (TypeIdentifierNode id : node.ids) {
            Node visited = nodeAccept(id);
            assert (visited instanceof TypeIdentifierNode);
            ids.add((TypeIdentifierNode) visited);
        }
        List<TypePredicateNode> conditions = new ArrayList<>();
        for (TypePredicateNode condition : node.conditions) {
            Node visited = nodeAccept(condition);
            assert (visited instanceof TypePredicateNode);
            conditions.add((TypePredicateNode) visited);
        }
        returnNode(new QuantNode(node.location(), node.kind, ids, conditions));
    }

    @Override
    public void visit(TypePredicateNode node) {
        List<TypeNode> args = new ArrayList<TypeNode>();
        for (TypeNode arg : node.args) {
            args.add(typeAccept(arg));
        }
        returnNode(new TypePredicateNode(node.location(), node.id, args));
    }

    @Override
    public void visit(DataDefinitionNode node) {
        returnNode(node);
    }

    @Override
    public void visit(DataQueryNode node) {
        returnNode(node);
    }

    @Override
    public void visit(RecordDefinition node) {
        returnNode(node);
    }

    @Override
    public void visit(ExponentNode node) {
        returnNode(node.transform(expAccept(node.base)));
    }

    @Override
    public void visit(ComprehensionNode node) {

        ExpressionNode expr = expAccept(node.expression);

        List<ComprehensionNode.Clause> clauses = new ArrayList<>();

        for (ComprehensionNode.Clause clause : node.clauses) {
            Node cl = nodeAccept(clause);
            assert (cl instanceof ComprehensionNode.Clause);
            clauses.add((ComprehensionNode.Clause) cl);
        }

        var transformed = new ComprehensionNode(node.kind, node.operator, expr, clauses, node.location());

        transformed.table = node.table;

        returnNode(transformed);
    }

    @Override
    public void visit(GeneratorClause clause) {
        IdentifierNode id = (IdentifierNode) nodeAccept(clause.id);

        ExpressionNode expression = expAccept(clause.expression);

        returnNode(clause.transform(id, expression));
    }

    @Override
    public void visit(ComprehensionNode.FilterClause clause) {
        ExpressionNode expression = expAccept(clause.expression);

        returnNode(clause.transform(expression));
    }

    @Override
    public void visit(ComprehensionNode.TupleGeneratorClause clause) {

        List<IdentifierNode> ids = new ArrayList<>();

        for (IdentifierNode id : clause.ids) {
            Node tr = nodeAccept(id);
            assert (tr instanceof IdentifierNode);
            ids.add((IdentifierNode) tr);
        }

        ExpressionNode expression = expAccept(clause.expression);

        returnNode(clause.transform(ids, expression));
    }

    @Override
    public void visit(ComprehensionNode.AssignmentClause clause) {
        IdentifierNode id = (IdentifierNode) nodeAccept(clause.id);

        ExpressionNode value = expAccept(clause.value);

        returnNode(clause.transform(id, value));
    }

    @Override
    public void visit(ComprehensionNode.TupleAssignmentClause clause) {
        List<IdentifierNode> ids = new ArrayList<>();

        for (IdentifierNode id : clause.ids) {
            ids.add((IdentifierNode) nodeAccept(id));
        }

        ExpressionNode value = expAccept(clause.value);

        returnNode(clause.transform(ids, value));
    }

    @Override
    public void visit(ListLiteralNode node) {

        List<ExpressionNode> transformed = new ArrayList<>();
        for (ExpressionNode element : node.elements) {
            Node tr = nodeAccept(element);
            assert (tr instanceof ExpressionNode);
            transformed.add((ExpressionNode) tr);
        }

        returnNode(new ListLiteralNode(node.location(), transformed));
    }

    @Override
    public void visit(SetLiteralNode node) {
        List<ExpressionNode> transformed = new ArrayList<>();
        for (ExpressionNode element : node.elements) {
            Node tr = nodeAccept(element);
            assert (tr instanceof ExpressionNode);
            transformed.add((ExpressionNode) tr);
        }

        returnNode(new SetLiteralNode(node.location(), transformed));
    }

}
