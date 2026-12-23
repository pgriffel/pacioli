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

public interface VisitorAlt<T> {

    T visit(ProgramNode node);

    T visit(IncludeNode node);

    T visit(ImportNode node);

    T visit(ExportNode node);

    T visit(AliasDefinition node);

    T visit(Declaration node);

    T visit(IndexSetDefinition node);

    T visit(MultiDeclaration node);

    T visit(Toplevel node);

    T visit(TypeDefinition node);

    T visit(UnitDefinition node);

    T visit(UnitVectorDefinition node);

    T visit(ValueDefinition node);

    T visit(ApplicationNode node);

    T visit(AssignmentNode node);

    T visit(BranchNode node);

    T visit(ConstNode node);

    T visit(ConversionNode node);

    T visit(IdentifierNode node);

    T visit(IfStatementNode node);

    T visit(KeyNode node);

    T visit(LambdaNode node);

    T visit(MatrixLiteralNode node);

    T visit(MatrixTypeNode node);

    T visit(ProjectionNode node);

    T visit(ReturnNode node);

    T visit(SequenceNode node);

    T visit(StatementNode node);

    T visit(StringNode node);

    T visit(TupleAssignmentNode node);

    T visit(WhileNode node);

    T visit(ForNode node);

    T visit(ForTupleNode node);

    T visit(BangTypeNode node);

    T visit(FunctionTypeNode node);

    T visit(NumberTypeNode node);

    T visit(SchemaNode node);

    T visit(TypeApplicationNode node);

    T visit(TypeIdentifierNode node);

    T visit(TypePowerNode node);

    T visit(PrefixUnitTypeNode node);

    T visit(TypeMultiplyNode node);

    T visit(TypeDivideNode node);

    T visit(TypeKroneckerNode node);

    T visit(TypePerNode node);

    T visit(NumberUnitNode node);

    T visit(UnitIdentifierNode node);

    T visit(UnitOperationNode node);

    T visit(UnitPowerNode node);

    T visit(LetNode letNode);

    T visit(LetBindingNode node);

    T visit(LetTupleBindingNode node);

    T visit(LetFunctionBindingNode node);

    T visit(IdListNode node);

    T visit(Documentation node);

    T visit(ClassDefinition node);

    T visit(ValueEquation node);

    T visit(InstanceDefinition node);

    T visit(TypeAssertion node);

    T visit(QuantNode node);

    T visit(TypePredicateNode node);

    T visit(DataDefinitionNode node);

    T visit(DataQueryNode node);

    T visit(RecordDefinition node);

    T visit(ExponentNode exponentNode);

    T visit(ComprehensionNode comprehensionNode);

    T visit(ComprehensionNode.GeneratorClause generatorClause);

    T visit(ComprehensionNode.FilterClause filterClause);

    T visit(ComprehensionNode.TupleGeneratorClause tupleGeneratorClause);

    T visit(ComprehensionNode.AssignmentClause assignmentClause);

    T visit(ComprehensionNode.TupleAssignmentClause tupleAssignmentClause);

    T visit(ReturnVoidNode returnVoidNode);

    T visit(ListLiteralNode listLiteralNode);

    T visit(SetLiteralNode setLiteralNode);
}
