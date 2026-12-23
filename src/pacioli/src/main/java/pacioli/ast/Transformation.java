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

import pacioli.ast.definition.*;
import pacioli.ast.expression.*;
import pacioli.ast.unit.*;
import pacioli.types.ast.*;

/**
 * A transformation walks the AST, creating a copy. Base class for AST
 * transformations.
 * 
 * Not a full clone since structure might be shared. For non-leaf nodes it
 * recursively transforms its children and always creates a new node. Leaf nodes
 * might or might not be copied.
 */
public class Transformation implements VisitorAlt<Node> {

    public Transformation() {
    }

    @Override
    public ProgramNode visit(ProgramNode program) {
        var includes = program.includes().stream().map(node -> (IncludeNode) node.accept(this)).toList();
        var imports = program.imports().stream().map(node -> (ImportNode) node.accept(this)).toList();
        var exports = program.exports().stream().map(node -> (ExportNode) node.accept(this)).toList();
        var defs = program.definitions().stream().map(node -> (Definition) node.accept(this)).toList();

        return new ProgramNode(program.location(), includes, imports, exports, defs);
    }

    @Override
    public IncludeNode visit(IncludeNode node) {
        return node;
    }

    @Override
    public ImportNode visit(ImportNode node) {
        return node;
    }

    @Override
    public ExportNode visit(ExportNode node) {
        return node;
    }

    @Override
    public AliasDefinition visit(AliasDefinition node) {
        var id = (TypeIdentifierNode) node.id.accept(this);
        var unit = (UnitNode) node.unit.accept(this);

        return new AliasDefinition(node.location(), id, unit);
    }

    @Override
    public Declaration visit(Declaration node) {
        var id = (IdentifierNode) node.id.accept(this);
        var type = (TypeNode) node.typeNode.accept(this);

        return new Declaration(node.location(), id, type);
    }

    @Override
    public IndexSetDefinition visit(IndexSetDefinition node) {
        var id = (TypeIdentifierNode) node.id.accept(this);

        if (node.isDynamic()) {
            return new IndexSetDefinition(node.location(), id, (ExpressionNode) node.body().accept(this));
        } else {
            return new IndexSetDefinition(node.location(), id, node.items());
        }
    }

    @Override
    public MultiDeclaration visit(MultiDeclaration node) {
        throw new RuntimeException("isn't this desugared?");
    }

    @Override
    public Toplevel visit(Toplevel node) {
        return new Toplevel(node.location(), (ExpressionNode) node.body.accept(this));
    }

    @Override
    public TypeDefinition visit(TypeDefinition node) {
        var quantNodes = node.quantNodes
                .stream()
                .map(quant -> (QuantNode) quant.accept(this))
                .toList();

        var lhs = (TypeNode) node.lhs.accept(this);
        var rhs = (TypeNode) node.rhs.accept(this);

        return new TypeDefinition(node.location(), quantNodes, lhs, rhs);
    }

    @Override
    public UnitDefinition visit(UnitDefinition node) {
        var id = (TypeIdentifierNode) node.id.accept(this);

        if (node.body.isPresent()) {
            var body = (UnitNode) node.body.get().accept(this);

            return new UnitDefinition(node.location(), id, node.symbol, body);
        } else {
            return new UnitDefinition(node.location(), id, node.symbol);
        }
    }

    @Override
    public UnitVectorDefinition visit(UnitVectorDefinition node) {
        var indexSetNode = (TypeIdentifierNode) node.indexSetNode.accept(this);

        // var unitNode = (TypeIdentifierNode) node.unitNode.accept(this);

        var items = node.items
                .stream()
                .map(item -> new UnitVectorDefinition.UnitDecl(item.key, (UnitNode) item.value.accept(this)))
                .toList();

        return new UnitVectorDefinition(node.location(), indexSetNode, node.unitNode, items);
    }

    @Override
    public ValueDefinition visit(ValueDefinition node) {
        var id = (IdentifierNode) node.id.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return new ValueDefinition(node.location(), id, body, node.isUserDefined);
    }

    @Override
    public ClassDefinition visit(ClassDefinition node) {
        var predicate = (TypePredicateNode) node.predicate.accept(this);

        var quantNodes = node.quantNodes
                .stream()
                .map(quant -> (QuantNode) quant.accept(this))
                .toList();

        var members = node.members
                .stream()
                .map(assertion -> (TypeAssertion) assertion.accept(this))
                .toList();

        return new ClassDefinition(node.location(), predicate, quantNodes, members);
    }

    @Override
    public InstanceDefinition visit(InstanceDefinition node) {
        var predicate = (TypePredicateNode) node.predicate.accept(this);

        var quantNodes = node.quantNodes
                .stream()
                .map(quant -> (QuantNode) quant.accept(this))
                .toList();

        var members = node.members
                .stream()
                .map(assertion -> (ValueEquation) assertion.accept(this))
                .toList();

        return new InstanceDefinition(node.location(), predicate, quantNodes, members);
    }

    @Override
    public ApplicationNode visit(ApplicationNode node) {
        var function = (ExpressionNode) node.function.accept(this);

        var args = node.arguments
                .stream()
                .map(arg -> (ExpressionNode) arg.accept(this))
                .toList();

        return node.transforms(function, args);
    }

    @Override
    public AssignmentNode visit(AssignmentNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    public BranchNode visit(BranchNode node) {
        var test = (ExpressionNode) node.test.accept(this);
        var positive = (ExpressionNode) node.positive.accept(this);
        var negative = (ExpressionNode) node.negative.accept(this);

        return node.transform(test, positive, negative);
    }

    @Override
    public ConstNode visit(ConstNode node) {
        return node;
    }

    @Override
    public ConversionNode visit(ConversionNode node) {
        return node.transform((TypeNode) node.typeNode.accept(this));
    }

    @Override
    public IdentifierNode visit(IdentifierNode node) {
        return node;
    }

    @Override
    public IfStatementNode visit(IfStatementNode node) {
        var main = new IfStatementNode.Case(
                (ExpressionNode) node.getMainCase().condition().accept(this),
                (SequenceNode) node.getMainCase().body().accept(this));

        var clauses = node.getOtherCases()
                .stream()
                .map(clause -> new IfStatementNode.Case(
                        (ExpressionNode) clause.condition().accept(this),
                        (SequenceNode) clause.body().accept(this)))
                .toList();

        var def = node.getDefault().map(seq -> (SequenceNode) seq.accept(this));

        if (def.isPresent()) {
            return new IfStatementNode(node.location(), main, clauses, def.get());
        } else {
            return new IfStatementNode(node.location(), main, clauses);
        }
    }

    @Override
    public KeyNode visit(KeyNode node) {
        var indexSets = node.indexSets
                .stream()
                .map(id -> (TypeIdentifierNode) id.accept(this))
                .toList();

        return new KeyNode(node.location(), indexSets, node.keys);
    }

    @Override
    public LambdaNode visit(LambdaNode node) {
        return node.transform((ExpressionNode) node.expression.accept(this));
    }

    @Override
    public MatrixLiteralNode visit(MatrixLiteralNode node) {
        return node.transform((TypeNode) node.typeNode.accept(this));
    }

    @Override
    public MatrixTypeNode visit(MatrixTypeNode node) {
        return node.transform((TypeNode) node.typeNode.accept(this));
    }

    @Override
    public ProjectionNode visit(ProjectionNode node) {
        throw new RuntimeException("todo");
    }

    @Override
    public ReturnNode visit(ReturnNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    public ReturnVoidNode visit(ReturnVoidNode node) {
        return node;
    }

    @Override
    public SequenceNode visit(SequenceNode node) {
        var items = node.items
                .stream()
                .map(item -> (ExpressionNode) item.accept(this))
                .toList();

        return node.transform(items);
    }

    @Override
    public StatementNode visit(StatementNode node) {
        return node.transform((SequenceNode) node.body.accept(this));
    }

    @Override
    public StringNode visit(StringNode node) {
        return node;
    }

    @Override
    public TupleAssignmentNode visit(TupleAssignmentNode node) {
        return node.transform((ExpressionNode) node.tuple.accept(this));
    }

    @Override
    public WhileNode visit(WhileNode node) {
        var test = (ExpressionNode) node.test.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return node.transform(test, body);
    }

    @Override
    public ForNode visit(ForNode node) {
        var items = (ExpressionNode) node.items.accept(this);
        var body = (SequenceNode) node.body.accept(this);

        return node.transform(node.var, items, body);
    }

    @Override
    public ForTupleNode visit(ForTupleNode node) {
        var items = (ExpressionNode) node.items.accept(this);
        var body = (SequenceNode) node.body.accept(this);

        return node.transform(node.vars, items, body);
    }

    @Override
    public BangTypeNode visit(BangTypeNode node) {
        return new BangTypeNode(node.location(), node.indexSet(), node.unit().orElse(null));
    }

    @Override
    public FunctionTypeNode visit(FunctionTypeNode node) {
        var domain = (TypeNode) node.domain.accept(this);
        var range = (TypeNode) node.range.accept(this);

        return node.transform(domain, range);
    }

    @Override
    public NumberTypeNode visit(NumberTypeNode node) {
        return node;
    }

    @Override
    public SchemaNode visit(SchemaNode node) {
        var quantNodes = node.quantNodes
                .stream()
                .map(quantNode -> (QuantNode) quantNode.accept(this))
                .toList();

        var type = (TypeNode) node.type.accept(this);

        // TODO: use a transform!?
        return new SchemaNode(node.location(), quantNodes, type, node.table);
    }

    @Override
    public TypeApplicationNode visit(TypeApplicationNode node) {
        var op = (TypeIdentifierNode) node.op.accept(this);

        var args = node.args
                .stream()
                .map(arg -> (TypeNode) arg.accept(this))
                .toList();

        return new TypeApplicationNode(node.location(), op, args);
    }

    @Override
    public TypeIdentifierNode visit(TypeIdentifierNode node) {
        return node;
    }

    @Override
    public TypePowerNode visit(TypePowerNode node) {
        return node.transform((TypeNode) node.base.accept(this));
    }

    @Override
    public PrefixUnitTypeNode visit(PrefixUnitTypeNode node) {
        var unit = (TypeIdentifierNode) node.unit.accept(this);

        return new PrefixUnitTypeNode(node.location(), node.prefix, unit);
    }

    @Override
    public TypeMultiplyNode visit(TypeMultiplyNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    public TypeDivideNode visit(TypeDivideNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    public TypeKroneckerNode visit(TypeKroneckerNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    public TypePerNode visit(TypePerNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    public NumberUnitNode visit(NumberUnitNode node) {
        return node;
    }

    @Override
    public UnitIdentifierNode visit(UnitIdentifierNode node) {
        return node.transform((TypeIdentifierNode) node.name.accept(this));
    }

    @Override
    public UnitOperationNode visit(UnitOperationNode node) {
        var left = (UnitNode) node.left.accept(this);
        var right = (UnitNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    public UnitPowerNode visit(UnitPowerNode node) {
        return node.transform((UnitNode) node.base.accept(this));
    }

    @Override
    public LetNode visit(LetNode node) {
        var binding = (LetNode.BindingNode) node.binding.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return node.transform(binding, body);
    }

    @Override
    public LetBindingNode visit(LetBindingNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    public LetTupleBindingNode visit(LetTupleBindingNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    public LetFunctionBindingNode visit(LetFunctionBindingNode node) {
        return node.transform((ExpressionNode) node.body.accept(this));
    }

    @Override
    public IdListNode visit(IdListNode node) {
        var ids = node.ids.stream().map(id -> (IdentifierNode) id.accept(this)).toList();

        return new IdListNode(node.location(), ids);
    }

    @Override
    public Documentation visit(Documentation node) {
        return node.transform((ExpressionNode) node.body.accept(this));
    }

    @Override
    public ValueEquation visit(ValueEquation node) {
        var id = (IdentifierNode) node.id.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return new ValueEquation(node.location(), id, body);
    }

    @Override
    public TypeAssertion visit(TypeAssertion node) {
        var id = (IdentifierNode) node.id.accept(this);

        var quantNodes = node.quantNodes
                .stream()
                .map(quant -> (QuantNode) quant.accept(this))
                .toList();

        var type = (TypeNode) node.type.accept(this);

        return new TypeAssertion(node.location(), id, quantNodes, type);
    }

    @Override
    public QuantNode visit(QuantNode node) {
        var ids = node.ids
                .stream()
                .map(id -> (TypeIdentifierNode) id.accept(this))
                .toList();

        var conditions = node.conditions
                .stream()
                .map(id -> (TypePredicateNode) id.accept(this))
                .toList();

        return new QuantNode(node.location(), node.kind, ids, conditions);
    }

    @Override
    public TypePredicateNode visit(TypePredicateNode node) {
        var args = node.args
                .stream()
                .map(arg -> (TypeNode) arg.accept(this))
                .toList();

        return new TypePredicateNode(node.location(), node.id, args);
    }

    @Override
    public DataDefinitionNode visit(DataDefinitionNode node) {
        return new DataDefinitionNode(node.location(), (TypeNode) node.declaredType.accept(this), node.bindings);
    }

    @Override
    public DataQueryNode visit(DataQueryNode node) {
        var source = (IdentifierNode) node.source.accept(this);
        return new DataQueryNode(node.contraDims, node.coDims, source, node.condition, node.location());
    }

    @Override
    public RecordDefinition visit(RecordDefinition node) {
        return node;
    }

    @Override
    public ExponentNode visit(ExponentNode node) {
        return node.transform((ExpressionNode) node.base.accept(this));
    }

    @Override
    public ComprehensionNode visit(ComprehensionNode node) {
        var expr = (ExpressionNode) node.expression.accept(this);

        var clauses = node.clauses
                .stream()
                .map(clause -> (ComprehensionNode.Clause) clause.accept(this))
                .toList();

        return node.transform(expr, clauses);
    }

    @Override
    public ComprehensionNode.GeneratorClause visit(ComprehensionNode.GeneratorClause clause) {
        var id = (IdentifierNode) clause.id.accept(this);

        var expression = (ExpressionNode) clause.expression.accept(this);

        return clause.transform(id, expression);
    }

    @Override
    public ComprehensionNode.FilterClause visit(ComprehensionNode.FilterClause clause) {
        var expression = (ExpressionNode) clause.expression.accept(this);

        return clause.transform(expression);
    }

    @Override
    public ComprehensionNode.TupleGeneratorClause visit(ComprehensionNode.TupleGeneratorClause clause) {
        var ids = clause.ids
                .stream()
                .map(id -> (IdentifierNode) id.accept(this))
                .toList();

        var expression = (ExpressionNode) clause.expression.accept(this);

        return clause.transform(ids, expression);
    }

    @Override
    public ComprehensionNode.AssignmentClause visit(ComprehensionNode.AssignmentClause clause) {
        var id = (IdentifierNode) clause.id.accept(this);

        var value = (ExpressionNode) clause.value.accept(this);

        return (clause.transform(id, value));
    }

    @Override
    public ComprehensionNode.TupleAssignmentClause visit(ComprehensionNode.TupleAssignmentClause clause) {
        var ids = clause.ids
                .stream()
                .map(id -> (IdentifierNode) id.accept(this))
                .toList();

        var value = (ExpressionNode) clause.value.accept(this);

        return clause.transform(ids, value);
    }

    @Override
    public ListLiteralNode visit(ListLiteralNode node) {
        var elements = node.elements
                .stream()
                .map(element -> (ExpressionNode) element.accept(this))
                .toList();

        return new ListLiteralNode(node.location(), elements);
    }

    @Override
    public SetLiteralNode visit(SetLiteralNode node) {
        var elements = node.elements
                .stream()
                .map(element -> (ExpressionNode) element.accept(this))
                .toList();

        return new SetLiteralNode(node.location(), elements);
    }

}
