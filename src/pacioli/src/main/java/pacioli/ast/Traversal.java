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
import pacioli.ast.definition.UnitVectorDefinition.UnitDecl;
import pacioli.ast.definition.ValueDefinition;
import pacioli.ast.definition.ValueEquation;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.AssignmentNode;
import pacioli.ast.expression.BranchNode;
import pacioli.ast.expression.ComprehensionNode;
import pacioli.ast.expression.ConstNode;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.DataDefinitionNode;
import pacioli.ast.expression.DataQueryNode;
import pacioli.ast.expression.ExponentNode;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.ForNode;
import pacioli.ast.expression.ForTupleNode;
import pacioli.ast.expression.IdListNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IfStatementNode;
import pacioli.ast.expression.KeyNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetBindingNode;
import pacioli.ast.expression.LetFunctionBindingNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.LetTupleBindingNode;
import pacioli.ast.expression.ListLiteralNode;
import pacioli.ast.expression.SetLiteralNode;
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.MatrixTypeNode;
import pacioli.ast.expression.ProjectionNode;
import pacioli.ast.expression.RecordDefinition;
import pacioli.ast.expression.ReturnNode;
import pacioli.ast.expression.ReturnVoidNode;
import pacioli.ast.expression.SequenceNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.expression.StringNode;
import pacioli.ast.expression.TupleAssignmentNode;
import pacioli.ast.expression.WhileNode;
import pacioli.ast.unit.NumberUnitNode;
import pacioli.ast.unit.UnitIdentifierNode;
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

/**
 * Sub interface to allow generic Void type without writing return null in all
 * visit methods.
 * 
 * The Void visit methods are replaced by void traverse methods.
 */
public interface Traversal extends VisitorAlt<Void> {

    @Override
    default Void visit(ProgramNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ProgramNode node) {

        for (IncludeNode includeNode : node.includes()) {
            includeNode.accept(this);
        }
        for (ImportNode importNode : node.imports()) {
            importNode.accept(this);
        }
        for (ExportNode exportNode : node.exports()) {
            exportNode.accept(this);
        }
        for (Definition def : node.definitions()) {
            def.accept(this);
        }
    }

    @Override
    default Void visit(IncludeNode node) {
        traverse(node);
        return null;
    }

    default void traverse(IncludeNode node) {
    }

    @Override
    default Void visit(ImportNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ImportNode node) {
    }

    @Override
    default Void visit(ExportNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ExportNode node) {
    }

    @Override
    default Void visit(AliasDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(AliasDefinition node) {
        // Pacioli.log("Alias");
        node.id.accept(this);
        node.unit.accept(this);
    }

    @Override
    default Void visit(Declaration node) {
        traverse(node);
        return null;
    }

    default void traverse(Declaration node) {
        // Pacioli.log("Decl");
        node.id.accept(this);
        node.typeNode.accept(this);
    }

    @Override
    default Void visit(IndexSetDefinition indexSetDefinition) {
        traverse(indexSetDefinition);
        return null;
    }

    default void traverse(IndexSetDefinition indexSetDefinition) {
        indexSetDefinition.id.accept(this);
        if (indexSetDefinition.isDynamic()) {
            indexSetDefinition.body().accept(this);
        }
    }

    @Override
    default Void visit(MultiDeclaration node) {
        traverse(node);
        return null;
    }

    default void traverse(MultiDeclaration node) {
        // Pacioli.log("Multidc");
        for (IdentifierNode id : node.ids) {
            id.accept(this);
        }
        node.node.accept(this);
    }

    @Override
    default Void visit(Toplevel node) {
        traverse(node);
        return null;
    }

    default void traverse(Toplevel node) {
        node.body.accept(this);
    }

    @Override
    default Void visit(TypeDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeDefinition node) {
        for (QuantNode id : node.quantNodes) {
            id.accept(this);
        }
        node.lhs.accept(this);
        node.rhs.accept(this);
    }

    @Override
    default Void visit(UnitDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(UnitDefinition node) {
        node.id.accept(this);
        if (node.body.isPresent()) {
            node.body.get().accept(this);
        }
    }

    @Override
    default Void visit(UnitVectorDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(UnitVectorDefinition node) {
        // Pacioli.log("Unitfecog");
        node.indexSetNode.accept(this);
        node.unitNode.accept(this);
        for (UnitDecl decl : node.items) {
            decl.value.accept(this);
        }
    }

    @Override
    default Void visit(ValueDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(ValueDefinition node) {
        node.id.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(ClassDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(ClassDefinition node) {
        node.predicate.accept(this);
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
        }
        for (TypeAssertion member : node.members) {
            member.accept(this);
        }
    }

    @Override
    default Void visit(InstanceDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(InstanceDefinition node) {
        node.predicate.accept(this);
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
        }
        for (ValueEquation member : node.members) {
            member.accept(this);
        }
    }

    @Override
    default Void visit(ApplicationNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ApplicationNode node) {
        node.function.accept(this);
        for (ExpressionNode argument : node.arguments) {
            argument.accept(this);
        }
    }

    @Override
    default Void visit(AssignmentNode node) {
        traverse(node);
        return null;
    }

    default void traverse(AssignmentNode node) {
        node.value.accept(this);
    }

    @Override
    default Void visit(BranchNode node) {
        traverse(node);
        return null;
    }

    default void traverse(BranchNode node) {
        node.test.accept(this);
        node.positive.accept(this);
        node.negative.accept(this);
    }

    @Override
    default Void visit(ConstNode constNode) {
        traverse(constNode);
        return null;
    }

    default void traverse(ConstNode constNode) {
    }

    @Override
    default Void visit(ConversionNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ConversionNode node) {
        node.typeNode.accept(this);
    }

    @Override
    default Void visit(IdentifierNode identifierNode) {
        traverse(identifierNode);
        return null;
    }

    default void traverse(IdentifierNode identifierNode) {
        // Pacioli.log("dient");
    }

    @Override
    default Void visit(IfStatementNode node) {
        traverse(node);
        return null;
    }

    default void traverse(IfStatementNode node) {
        node.getMainCase().condition().accept(this);
        node.getMainCase().body().accept(this);

        for (IfStatementNode.Case clause : node.getOtherCases()) {
            clause.condition().accept(this);
            clause.body().accept(this);
        }

        node.getDefault().ifPresent(def -> def.accept(this));
    }

    @Override
    default Void visit(KeyNode node) {
        traverse(node);
        return null;
    }

    default void traverse(KeyNode node) {
        for (TypeIdentifierNode id : node.indexSets) {
            id.accept(this);
        }
    }

    @Override
    default Void visit(LambdaNode node) {
        traverse(node);
        return null;
    }

    default void traverse(LambdaNode node) {
        node.expression.accept(this);
    }

    @Override
    default Void visit(MatrixLiteralNode node) {
        traverse(node);
        return null;
    }

    default void traverse(MatrixLiteralNode node) {
        // Pacioli.log("matrix");
        node.typeNode.accept(this);
    }

    @Override
    default Void visit(MatrixTypeNode node) {
        traverse(node);
        return null;
    }

    default void traverse(MatrixTypeNode node) {
        // Pacioli.log("mattype");
        node.typeNode.accept(this);
    }

    @Override
    default Void visit(ProjectionNode projectionNode) {
        traverse(projectionNode);
        return null;
    }

    default void traverse(ProjectionNode projectionNode) {
        // Pacioli.log("projd");
    }

    @Override
    default Void visit(ReturnNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ReturnNode node) {
        node.value.accept(this);
    }

    @Override
    default Void visit(ReturnVoidNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ReturnVoidNode node) {
    }

    @Override
    default Void visit(SequenceNode node) {
        traverse(node);
        return null;
    }

    default void traverse(SequenceNode node) {
        for (ExpressionNode argument : node.items) {
            argument.accept(this);
        }
    }

    @Override
    default Void visit(StatementNode node) {
        traverse(node);
        return null;
    }

    default void traverse(StatementNode node) {
        node.body.accept(this);
    }

    @Override
    default Void visit(StringNode stringNode) {
        traverse(stringNode);
        return null;
    }

    default void traverse(StringNode stringNode) {
    }

    @Override
    default Void visit(TupleAssignmentNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TupleAssignmentNode node) {
        // Pacioli.log("tup");
        node.tuple.accept(this);
    }

    @Override
    default Void visit(WhileNode node) {
        traverse(node);
        return null;
    }

    default void traverse(WhileNode node) {
        node.test.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(ForNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ForNode node) {
        node.items.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(ForTupleNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ForTupleNode node) {
        node.items.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(BangTypeNode node) {
        traverse(node);
        return null;
    }

    default void traverse(BangTypeNode node) {
        node.indexSet().accept(this);
        if (node.unit().isPresent()) {
            node.unit().get().accept(this);
        }
    }

    @Override
    default Void visit(FunctionTypeNode node) {
        traverse(node);
        return null;
    }

    default void traverse(FunctionTypeNode node) {
        node.domain.accept(this);
        node.range.accept(this);
    }

    @Override
    default Void visit(NumberTypeNode numberTypeNode) {
        traverse(numberTypeNode);
        return null;
    }

    default void traverse(NumberTypeNode numberTypeNode) {
    }

    @Override
    default Void visit(SchemaNode node) {
        traverse(node);
        return null;
    }

    default void traverse(SchemaNode node) {
        for (QuantNode arg : node.quantNodes) {
            arg.accept(this);
        }
        node.type.accept(this);
    }

    @Override
    default Void visit(TypeApplicationNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeApplicationNode node) {
        node.op.accept(this);
        for (TypeNode arg : node.args) {
            arg.accept(this);
        }
    }

    @Override
    default Void visit(TypeIdentifierNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeIdentifierNode node) {
    }

    @Override
    default Void visit(TypePowerNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypePowerNode node) {
        node.base.accept(this);
    }

    @Override
    default Void visit(PrefixUnitTypeNode node) {
        traverse(node);
        return null;
    }

    default void traverse(PrefixUnitTypeNode node) {
        // Do we want to accept the prefix?
        // node.prefix.accept(this);
        node.unit.accept(this);
    }

    @Override
    default Void visit(TypeMultiplyNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeMultiplyNode node) {
        node.left.accept(this);
        node.right.accept(this);
    }

    @Override
    default Void visit(TypeDivideNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeDivideNode node) {
        node.left.accept(this);
        node.right.accept(this);
    }

    @Override
    default Void visit(TypeKroneckerNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeKroneckerNode node) {
        node.left.accept(this);
        node.right.accept(this);
    }

    @Override
    default Void visit(TypePerNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypePerNode node) {
        node.left.accept(this);
        node.right.accept(this);
    }

    @Override
    default Void visit(NumberUnitNode numberUnitNode) {
        traverse(numberUnitNode);
        return null;
    }

    default void traverse(NumberUnitNode numberUnitNode) {
    }

    @Override
    default Void visit(UnitIdentifierNode node) {
        traverse(node);
        return null;
    }

    default void traverse(UnitIdentifierNode node) {
        node.name.accept(this);
    }

    @Override
    default Void visit(UnitOperationNode node) {
        traverse(node);
        return null;
    }

    default void traverse(UnitOperationNode node) {
        node.left.accept(this);
        node.right.accept(this);
    }

    @Override
    default Void visit(UnitPowerNode node) {
        traverse(node);
        return null;
    }

    default void traverse(UnitPowerNode node) {
        node.base.accept(this);
    }

    @Override
    default Void visit(LetNode node) {
        traverse(node);
        return null;
    }

    default void traverse(LetNode node) {
        node.binding.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(LetBindingNode node) {
        traverse(node);
        return null;
    }

    default void traverse(LetBindingNode node) {
        node.value.accept(this);
    }

    @Override
    default Void visit(LetTupleBindingNode node) {
        traverse(node);
        return null;
    }

    default void traverse(LetTupleBindingNode node) {
        node.value.accept(this);
    }

    @Override
    default Void visit(LetFunctionBindingNode node) {
        traverse(node);
        return null;
    }

    default void traverse(LetFunctionBindingNode node) {
        node.body.accept(this);
    }

    @Override
    default Void visit(IdListNode node) {
        traverse(node);
        return null;
    }

    default void traverse(IdListNode node) {
        for (IdentifierNode id : node.ids) {
            id.accept(this);
        }
    }

    @Override
    default Void visit(Documentation node) {
        traverse(node);
        return null;
    }

    default void traverse(Documentation node) {
        // node.id.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(ValueEquation node) {
        traverse(node);
        return null;
    }

    default void traverse(ValueEquation node) {
        node.id.accept(this);
        node.body.accept(this);
    }

    @Override
    default Void visit(TypeAssertion node) {
        traverse(node);
        return null;
    }

    default void traverse(TypeAssertion node) {
        node.id.accept(this);
        node.type.accept(this);
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
        }
    }

    @Override
    default Void visit(QuantNode node) {
        traverse(node);
        return null;
    }

    default void traverse(QuantNode node) {
        for (TypeIdentifierNode id : node.ids) {
            id.accept(this);
        }
        for (TypePredicateNode condition : node.conditions) {
            condition.accept(this);
        }
    }

    @Override
    default Void visit(TypePredicateNode node) {
        traverse(node);
        return null;
    }

    default void traverse(TypePredicateNode node) {
        node.id.accept(this);
        for (TypeNode arg : node.args) {
            arg.accept(this);
        }
    }

    @Override
    default Void visit(DataDefinitionNode node) {
        traverse(node);
        return null;
    }

    default void traverse(DataDefinitionNode node) {
    }

    @Override
    default Void visit(DataQueryNode node) {
        traverse(node);
        return null;
    }

    default void traverse(DataQueryNode node) {
    }

    @Override
    default Void visit(RecordDefinition node) {
        traverse(node);
        return null;
    }

    default void traverse(RecordDefinition node) {
    }

    @Override
    default Void visit(ExponentNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ExponentNode node) {
        node.base.accept(this);
    }

    @Override
    default Void visit(ComprehensionNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ComprehensionNode node) {
        node.expression.accept(this);
        for (ComprehensionNode.Clause clause : node.clauses) {
            clause.accept(this);
        }
    }

    @Override
    default Void visit(ComprehensionNode.GeneratorClause clause) {
        traverse(clause);
        return null;
    }

    default void traverse(ComprehensionNode.GeneratorClause clause) {
        clause.id.accept(this);
        clause.expression.accept(this);
    }

    @Override
    default Void visit(ComprehensionNode.FilterClause clause) {
        traverse(clause);
        return null;
    }

    default void traverse(ComprehensionNode.FilterClause clause) {
        clause.expression.accept(this);
    }

    @Override
    default Void visit(ComprehensionNode.TupleGeneratorClause clause) {
        traverse(clause);
        return null;
    }

    default void traverse(ComprehensionNode.TupleGeneratorClause clause) {
        for (IdentifierNode id : clause.ids) {
            id.accept(this);
        }
        clause.expression.accept(this);
    }

    @Override
    default Void visit(ComprehensionNode.AssignmentClause clause) {
        traverse(clause);
        return null;
    }

    default void traverse(ComprehensionNode.AssignmentClause clause) {
        clause.id.accept(this);
        clause.value.accept(this);
    }

    @Override
    default Void visit(ComprehensionNode.TupleAssignmentClause clause) {
        traverse(clause);
        return null;
    }

    default void traverse(ComprehensionNode.TupleAssignmentClause clause) {
        for (IdentifierNode id : clause.ids) {
            id.accept(this);
        }
        clause.value.accept(this);
    }

    @Override
    default Void visit(ListLiteralNode node) {
        traverse(node);
        return null;
    }

    default void traverse(ListLiteralNode node) {
        for (ExpressionNode element : node.elements) {
            element.accept(this);
        }
    }

    @Override
    default Void visit(SetLiteralNode node) {
        traverse(node);
        return null;
    }

    default void traverse(SetLiteralNode node) {
        for (ExpressionNode element : node.elements) {
            element.accept(this);
        }
    }

}
