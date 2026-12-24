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
 * A transformation walks the AST, creating a copy. Base for AST
 * transformations.
 * 
 * Not a full clone since structure might be shared. For non-leaf nodes it
 * recursively transforms its children and always creates a new node. Leaf nodes
 * might or might not be copied.
 */
public interface Transformation extends VisitorAlt<Node> {

    @Override
    default Node visit(ProgramNode program) {
        var includes = program.includes().stream().map(node -> (IncludeNode) node.accept(this)).toList();
        var imports = program.imports().stream().map(node -> (ImportNode) node.accept(this)).toList();
        var exports = program.exports().stream().map(node -> (ExportNode) node.accept(this)).toList();
        var defs = program.definitions().stream().map(node -> (Definition) node.accept(this)).toList();

        return new ProgramNode(program.location(), includes, imports, exports, defs);
    }

    @Override
    default Node visit(IncludeNode node) {
        return node;
    }

    @Override
    default Node visit(ImportNode node) {
        return node;
    }

    @Override
    default Node visit(ExportNode node) {
        return node;
    }

    @Override
    default Node visit(AliasDefinition node) {
        var id = (TypeIdentifierNode) node.id.accept(this);
        var unit = (UnitNode) node.unit.accept(this);

        return new AliasDefinition(node.location(), id, unit);
    }

    @Override
    default Node visit(Declaration node) {
        var id = (IdentifierNode) node.id.accept(this);
        var type = (TypeNode) node.typeNode.accept(this);

        return new Declaration(node.location(), id, type, node.arguments().orElse(null), node.isPrimitive());
    }

    @Override
    default Node visit(IndexSetDefinition node) {
        var id = (TypeIdentifierNode) node.id.accept(this);

        if (node.isDynamic()) {
            return new IndexSetDefinition(node.location(), id, (ExpressionNode) node.body().accept(this));
        } else {
            return new IndexSetDefinition(node.location(), id, node.items());
        }
    }

    @Override
    default Node visit(MultiDeclaration node) {
        throw new RuntimeException("isn't this desugared?");
    }

    @Override
    default Node visit(Toplevel node) {
        return new Toplevel(node.location(), (ExpressionNode) node.body.accept(this));
    }

    @Override
    default Node visit(TypeDefinition node) {
        var quantNodes = node.quantNodes
                .stream()
                .map(quant -> (QuantNode) quant.accept(this))
                .toList();

        var lhs = (TypeNode) node.lhs.accept(this);
        var rhs = (TypeNode) node.rhs.accept(this);

        return new TypeDefinition(node.location(), quantNodes, lhs, rhs);
    }

    @Override
    default Node visit(UnitDefinition node) {
        var id = (TypeIdentifierNode) node.id.accept(this);

        if (node.body.isPresent()) {
            var body = (UnitNode) node.body.get().accept(this);

            return new UnitDefinition(node.location(), id, node.symbol, body);
        } else {
            return new UnitDefinition(node.location(), id, node.symbol);
        }
    }

    @Override
    default Node visit(UnitVectorDefinition node) {
        var indexSetNode = (TypeIdentifierNode) node.indexSetNode.accept(this);

        // var unitNode = (TypeIdentifierNode) node.unitNode.accept(this);

        var items = node.items
                .stream()
                .map(item -> new UnitVectorDefinition.UnitDecl(item.key, (UnitNode) item.value.accept(this)))
                .toList();

        return new UnitVectorDefinition(node.location(), indexSetNode, node.unitNode, items);
    }

    @Override
    default Node visit(ValueDefinition node) {
        var id = (IdentifierNode) node.id.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return new ValueDefinition(node.location(), id, body, node.isUserDefined);
    }

    @Override
    default Node visit(ClassDefinition node) {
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
    default Node visit(InstanceDefinition node) {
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
    default Node visit(ApplicationNode node) {
        var function = (ExpressionNode) node.function.accept(this);

        var args = node.arguments
                .stream()
                .map(arg -> (ExpressionNode) arg.accept(this))
                .toList();

        return node.transforms(function, args);
    }

    @Override
    default Node visit(AssignmentNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    default Node visit(BranchNode node) {
        var test = (ExpressionNode) node.test.accept(this);
        var positive = (ExpressionNode) node.positive.accept(this);
        var negative = (ExpressionNode) node.negative.accept(this);

        return node.transform(test, positive, negative);
    }

    @Override
    default Node visit(ConstNode node) {
        return node;
    }

    @Override
    default Node visit(ConversionNode node) {
        return node.transform((TypeNode) node.typeNode.accept(this));
    }

    @Override
    default Node visit(IdentifierNode node) {
        return node;
    }

    @Override
    default Node visit(IfStatementNode node) {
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
    default Node visit(KeyNode node) {
        var indexSets = node.indexSets
                .stream()
                .map(id -> (TypeIdentifierNode) id.accept(this))
                .toList();

        return new KeyNode(node.location(), indexSets, node.keys);
    }

    @Override
    default Node visit(LambdaNode node) {
        return node.transform((ExpressionNode) node.expression.accept(this));
    }

    @Override
    default Node visit(MatrixLiteralNode node) {
        return node.transform((TypeNode) node.typeNode.accept(this));
    }

    @Override
    default Node visit(MatrixTypeNode node) {
        return node.transform((TypeNode) node.typeNode.accept(this));
    }

    @Override
    default Node visit(ProjectionNode node) {
        throw new RuntimeException("todo");
    }

    @Override
    default Node visit(ReturnNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    default Node visit(ReturnVoidNode node) {
        return node;
    }

    @Override
    default Node visit(SequenceNode node) {
        var items = node.items
                .stream()
                .map(item -> (ExpressionNode) item.accept(this))
                .toList();

        return node.transform(items);
    }

    @Override
    default Node visit(StatementNode node) {
        return node.transform((SequenceNode) node.body.accept(this));
    }

    @Override
    default Node visit(StringNode node) {
        return node;
    }

    @Override
    default Node visit(TupleAssignmentNode node) {
        return node.transform((ExpressionNode) node.tuple.accept(this));
    }

    @Override
    default Node visit(WhileNode node) {
        var test = (ExpressionNode) node.test.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return node.transform(test, body);
    }

    @Override
    default Node visit(ForNode node) {
        var items = (ExpressionNode) node.items.accept(this);
        var body = (SequenceNode) node.body.accept(this);

        return node.transform(node.var, items, body);
    }

    @Override
    default Node visit(ForTupleNode node) {
        var items = (ExpressionNode) node.items.accept(this);
        var body = (SequenceNode) node.body.accept(this);

        return node.transform(node.vars, items, body);
    }

    @Override
    default Node visit(BangTypeNode node) {
        return new BangTypeNode(node.location(), node.indexSet(), node.unit().orElse(null));
    }

    @Override
    default Node visit(FunctionTypeNode node) {
        var domain = (TypeNode) node.domain.accept(this);
        var range = (TypeNode) node.range.accept(this);

        return node.transform(domain, range);
    }

    @Override
    default Node visit(NumberTypeNode node) {
        return node;
    }

    @Override
    default Node visit(SchemaNode node) {
        var quantNodes = node.quantNodes
                .stream()
                .map(quantNode -> (QuantNode) quantNode.accept(this))
                .toList();

        var type = (TypeNode) node.type.accept(this);

        // TODO: use a transform!?
        return new SchemaNode(node.location(), quantNodes, type, node.table);
    }

    @Override
    default Node visit(TypeApplicationNode node) {
        var op = (TypeIdentifierNode) node.op.accept(this);

        var args = node.args
                .stream()
                .map(arg -> (TypeNode) arg.accept(this))
                .toList();

        return new TypeApplicationNode(node.location(), op, args);
    }

    @Override
    default Node visit(TypeIdentifierNode node) {
        return node;
    }

    @Override
    default Node visit(TypePowerNode node) {
        return node.transform((TypeNode) node.base.accept(this));
    }

    @Override
    default Node visit(PrefixUnitTypeNode node) {
        var unit = (TypeIdentifierNode) node.unit.accept(this);

        return new PrefixUnitTypeNode(node.location(), node.prefix, unit);
    }

    @Override
    default Node visit(TypeMultiplyNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    default Node visit(TypeDivideNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    default Node visit(TypeKroneckerNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    default Node visit(TypePerNode node) {
        var left = (TypeNode) node.left.accept(this);
        var right = (TypeNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    default Node visit(NumberUnitNode node) {
        return node;
    }

    @Override
    default Node visit(UnitIdentifierNode node) {
        return node.transform((TypeIdentifierNode) node.name.accept(this));
    }

    @Override
    default Node visit(UnitOperationNode node) {
        var left = (UnitNode) node.left.accept(this);
        var right = (UnitNode) node.right.accept(this);

        return node.transform(left, right);
    }

    @Override
    default Node visit(UnitPowerNode node) {
        return node.transform((UnitNode) node.base.accept(this));
    }

    @Override
    default Node visit(LetNode node) {
        var binding = (LetNode.BindingNode) node.binding.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return node.transform(binding, body);
    }

    @Override
    default Node visit(LetBindingNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    default Node visit(LetTupleBindingNode node) {
        return node.transform((ExpressionNode) node.value.accept(this));
    }

    @Override
    default Node visit(LetFunctionBindingNode node) {
        return node.transform((ExpressionNode) node.body.accept(this));
    }

    @Override
    default Node visit(IdListNode node) {
        var ids = node.ids.stream().map(id -> (IdentifierNode) id.accept(this)).toList();

        return new IdListNode(node.location(), ids);
    }

    @Override
    default Node visit(Documentation node) {
        return node.transform((ExpressionNode) node.body.accept(this));
    }

    @Override
    default Node visit(ValueEquation node) {
        var id = (IdentifierNode) node.id.accept(this);
        var body = (ExpressionNode) node.body.accept(this);

        return new ValueEquation(node.location(), id, body);
    }

    @Override
    default Node visit(TypeAssertion node) {
        var id = (IdentifierNode) node.id.accept(this);

        var quantNodes = node.quantNodes
                .stream()
                .map(quant -> (QuantNode) quant.accept(this))
                .toList();

        var type = (TypeNode) node.type.accept(this);

        return new TypeAssertion(node.location(), id, quantNodes, type);
    }

    @Override
    default Node visit(QuantNode node) {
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
    default Node visit(TypePredicateNode node) {
        var args = node.args
                .stream()
                .map(arg -> (TypeNode) arg.accept(this))
                .toList();

        return new TypePredicateNode(node.location(), node.id, args);
    }

    @Override
    default Node visit(DataDefinitionNode node) {
        return new DataDefinitionNode(node.location(), (TypeNode) node.declaredType.accept(this), node.bindings);
    }

    @Override
    default Node visit(DataQueryNode node) {
        var source = (IdentifierNode) node.source.accept(this);
        return new DataQueryNode(node.contraDims, node.coDims, source, node.condition, node.location());
    }

    @Override
    default Node visit(RecordDefinition node) {
        return node;
    }

    @Override
    default Node visit(ExponentNode node) {
        return node.transform((ExpressionNode) node.base.accept(this));
    }

    @Override
    default Node visit(ComprehensionNode node) {
        var expr = (ExpressionNode) node.expression.accept(this);

        var clauses = node.clauses
                .stream()
                .map(clause -> (ComprehensionNode.Clause) clause.accept(this))
                .toList();

        return node.transform(expr, clauses);
    }

    @Override
    default Node visit(ComprehensionNode.GeneratorClause clause) {
        var id = (IdentifierNode) clause.id.accept(this);

        var expression = (ExpressionNode) clause.expression.accept(this);

        return clause.transform(id, expression);
    }

    @Override
    default ComprehensionNode.FilterClause visit(ComprehensionNode.FilterClause clause) {
        var expression = (ExpressionNode) clause.expression.accept(this);

        return clause.transform(expression);
    }

    @Override
    default Node visit(ComprehensionNode.TupleGeneratorClause clause) {
        var ids = clause.ids
                .stream()
                .map(id -> (IdentifierNode) id.accept(this))
                .toList();

        var expression = (ExpressionNode) clause.expression.accept(this);

        return clause.transform(ids, expression);
    }

    @Override
    default Node visit(ComprehensionNode.AssignmentClause clause) {
        var id = (IdentifierNode) clause.id.accept(this);

        var value = (ExpressionNode) clause.value.accept(this);

        return (clause.transform(id, value));
    }

    @Override
    default Node visit(ComprehensionNode.TupleAssignmentClause clause) {
        var ids = clause.ids
                .stream()
                .map(id -> (IdentifierNode) id.accept(this))
                .toList();

        var value = (ExpressionNode) clause.value.accept(this);

        return clause.transform(ids, value);
    }

    @Override
    default Node visit(ListLiteralNode node) {
        var elements = node.elements
                .stream()
                .map(element -> (ExpressionNode) element.accept(this))
                .toList();

        return new ListLiteralNode(node.location(), elements);
    }

    @Override
    default Node visit(SetLiteralNode node) {
        var elements = node.elements
                .stream()
                .map(element -> (ExpressionNode) element.accept(this))
                .toList();

        return new SetLiteralNode(node.location(), elements);
    }

}
