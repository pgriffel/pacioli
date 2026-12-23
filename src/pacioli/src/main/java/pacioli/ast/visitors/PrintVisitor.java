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
import java.util.List;
import java.util.Optional;

import pacioli.ast.ExportNode;
import pacioli.ast.ImportNode;
import pacioli.ast.IncludeNode;
import pacioli.ast.Node;
import pacioli.ast.ProgramNode;
import pacioli.ast.Visitor;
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
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.MatrixLiteralNode.ValueDecl;
import pacioli.ast.expression.MatrixTypeNode;
import pacioli.ast.expression.ProjectionNode;
import pacioli.ast.expression.RecordDefinition;
import pacioli.ast.expression.ReturnNode;
import pacioli.ast.expression.ReturnVoidNode;
import pacioli.ast.expression.SequenceNode;
import pacioli.ast.expression.SetLiteralNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.expression.StringNode;
import pacioli.ast.expression.TupleAssignmentNode;
import pacioli.ast.expression.WhileNode;
import pacioli.ast.expression.ComprehensionNode.AssignmentClause;
import pacioli.ast.expression.ComprehensionNode.FilterClause;
import pacioli.ast.expression.ComprehensionNode.GeneratorClause;
import pacioli.ast.expression.ComprehensionNode.Kind;
import pacioli.ast.expression.ComprehensionNode.TupleAssignmentClause;
import pacioli.ast.expression.ComprehensionNode.TupleGeneratorClause;
import pacioli.ast.unit.NumberUnitNode;
import pacioli.ast.unit.UnitIdentifierNode;
import pacioli.ast.unit.UnitOperationNode;
import pacioli.ast.unit.UnitPowerNode;
import pacioli.compiler.Printer;
import pacioli.symboltable.info.ValueInfo;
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
import pacioli.types.ast.TypePerNode;
import pacioli.types.ast.TypePowerNode;
import pacioli.types.ast.TypePredicateNode;
import pacioli.types.type.TypeObject;

public class PrintVisitor implements Visitor {

    Printer out;

    boolean printVariableTypes = false;

    public PrintVisitor(Printer printer) {
        out = printer;
    }

    public PrintVisitor(Printer printer, boolean printVariableTypes) {
        out = printer;
        this.printVariableTypes = printVariableTypes;
    }

    public void write(String text) {
        out.write(text);
    }

    public void format(String string, Object... args) {
        out.format(string, args);
    }

    public void mark() {
        out.mark();
    }

    public void unmark() {
        out.unmark();
    }

    public void newline() {
        out.newline();
    }

    public void newlineUp() {
        out.newlineUp();
    }

    public void newlineDown() {
        out.newlineDown();
    }

    protected void writeCommaSeparated(List<? extends Node> nodes) {
        writeSeparated(nodes, ", ");
    }

    protected void writeSeparated(List<? extends Node> nodes, String delimiter) {
        Boolean sep = false;
        for (Node node : nodes) {
            if (sep) {
                write(delimiter);
            } else {
                sep = true;
            }
            node.accept(this);
        }
    }

    @Override
    public void visit(ProgramNode node) {
        for (ImportNode importNode : node.imports()) {
            importNode.accept(this);
            newline();
        }
        if (node.imports().size() > 0) {
            newline();
        }
        for (IncludeNode include : node.includes()) {
            include.accept(this);
            newline();
        }
        if (node.includes().size() > 0) {
            newline();
        }
        for (ExportNode exportNode : node.exports()) {
            exportNode.accept(this);
            newline();
        }
        if (node.exports().size() > 0) {
            newline();
        }
        for (Definition def : node.definitions()) {
            def.accept(this);
            newline();
            newline();
        }
    }

    @Override
    public void visit(IncludeNode node) {
        format("include %s;", node.name.valueString());
    }

    @Override
    public void visit(ImportNode node) {
        format("import %s;", node.name.valueString());
    }

    @Override
    public void visit(ExportNode node) {
        format("export");
        String sep = " ";
        for (IdentifierNode id : node.identifiers) {
            format(sep);
            id.accept(this);
            sep = ", ";
        }
        format(";");
    }

    @Override
    public void visit(AliasDefinition node) {
        write("defalias ");
        node.id.accept(this);
        write(" ");
        node.unit.accept(this);
        write(";");
    }

    @Override
    public void visit(Declaration node) {
        out.format("declare %s :: ", node.name());
        newline();
        write("    ");
        node.typeNode.accept(this);
        write(";");
    }

    @Override
    public void visit(IndexSetDefinition indexSetDefinition) {
        write("defindex ");
        write("TODO!");
        write(";");
    }

    @Override
    public void visit(MultiDeclaration node) {
        write("declare ");
        writeCommaSeparated(node.ids);
        write(" :: ");
        newline();
        write("    ");
        node.node.accept(this);
        write(";");
    }

    @Override
    public void visit(Toplevel node) {
        node.body.accept(this);
    }

    @Override
    public void visit(TypeDefinition node) {
        write("deftype ");
        write(node.createContext().pretty());
        node.lhs.accept(this);
        write(" = ");
        newline();
        write("    ");
        node.rhs.accept(this);
        write(";");
    }

    @Override
    public void visit(UnitDefinition node) {
        write("defunit ");
        node.id.accept(this);
        format(" %s", node.symbol);
        if (node.body.isPresent()) {
            write(" = ");
            node.body.get().accept(this);
        }
        write(";");
    }

    @Override
    public void visit(UnitVectorDefinition node) {
        format("defunit %s = {", node.name());
        newlineUp();
        Boolean sep = false;
        for (UnitDecl entry : node.items) {
            if (sep) {
                write(",");
                newline();
            } else {
                sep = true;
            }
            entry.key.accept(this);
            write(": ");
            entry.value.accept(this);
        }
        newlineDown();
        out.print("};");
    }

    @Override
    public void visit(ValueDefinition node) {
        if (node.body instanceof MatrixLiteralNode) {
            mark();
            write("defmatrix");
            node.body.accept(this);
            unmark();
        } else {
            mark();
            write("define ");
            node.id.accept(this);
            write(" =");
            newlineUp();
            node.body.accept(this);
            write(";");
            unmark();
        }
    }

    @Override
    public void visit(ApplicationNode node) {

        boolean wrap = node.countNodes() > 10;
        // Write the function name
        if (node.function instanceof LambdaNode) {
            write("(");
            node.function.accept(this);
            write(")");
        } else {
            node.function.accept(this);
        }

        // Write the arguments
        write("(");

        mark();

        Boolean first = true;
        for (ExpressionNode argument : node.arguments) {
            if (!first) {
                write(", ");
                if (wrap) {
                    newline();
                }
            }
            argument.accept(this);
            first = false;
        }
        write(")");

        unmark();
    }

    @Override
    public void visit(AssignmentNode node) {
        node.var.accept(this);
        write(" := ");
        node.value.accept(this);
    }

    @Override
    public void visit(BranchNode node) {

        mark();

        // Write the if ... then line
        write("if ");
        node.test.accept(this);
        write(" then");

        newlineUp();

        // Write the positive branch
        node.positive.accept(this);

        newlineDown();
        write("else");
        newlineUp();

        // Write the negative branch
        node.negative.accept(this);

        newlineDown();

        write("end");

        unmark();
    }

    @Override
    public void visit(ConstNode node) {
        // out.format("const(\"%s\")", node.valueString());
        out.write(node.valueString());
    }

    @Override
    public void visit(ConversionNode node) {
        node.typeNode.accept(this);
    }

    @Override
    public void visit(IdentifierNode identifierNode) {
        write(identifierNode.name());
    }

    @Override
    public void visit(IfStatementNode node) {
        out.write("if ");
        node.getMainCase().condition().accept(this);
        out.write(" then");
        newlineUp();
        node.getMainCase().body().accept(this);
        newlineDown();

        for (IfStatementNode.Case clause : node.getOtherCases()) {
            out.write("else if ");
            clause.condition().accept(this);
            out.write(" then");
            newlineUp();
            clause.body().accept(this);
            newlineDown();
        }

        if (node.getDefault().isPresent()) {
            out.write("else");
            newlineUp();
            node.getDefault().get().accept(this);
            newlineDown();
        }

        out.write("end");
    }

    @Override
    public void visit(KeyNode node) {
        int size = node.width();
        if (size == 0) {
            write("_");
        } else {
            for (int i = 0; i < size; i++) {
                if (0 < i) {
                    write("%");
                }
                format("%s@%s", node.indexSets.get(i).name(), node.keys.get(i).name());
            }
        }
    }

    @Override
    public void visit(LambdaNode node) {
        if (node.varArgs) {
            out.format("_lambda %s ", node.arguments.get(0));
            node.expression.accept(this);
            out.format(" end");
            return;
        }

        boolean wrap = node.countNodes() > 10;
        mark();
        write("(");
        Boolean first = true;
        for (String arg : node.arguments) {
            if (!first) {
                out.format(", ");
            }

            out.format(arg);

            if (printVariableTypes && node.isResolved()) {
                write(": ");
                ValueInfo info = node.valueTable().lookup(arg);
                if (info.hasInferredType()) {
                    write(info.effectiveType().pretty());
                } else {
                    write("?");
                }
            }

            first = false;
        }
        out.write(") -> ");

        if (wrap) {
            newlineUp();
        }
        node.expression.accept(this);
        // newlineDown();
        unmark();
    }

    /**
     * Only occurs as body of a ValueDefinition. See the special handling in the
     * printing there.
     */
    @Override
    public void visit(MatrixLiteralNode node) {
        // Setting
        boolean wrap = true;

        write(" :: ");
        node.typeNode.accept(this);
        write(" = ");
        boolean first = true;
        for (ValueDecl pair : node.pairs) {
            if (first) {
                first = false;
                write("{");
                if (wrap) {
                    newlineUp();
                }
            } else {
                write(",");
                if (wrap) {
                    newline();
                }
            }
            write(pair.pretty());
        }
        if (wrap) {
            newlineDown();
        }
        out.print("}");
    }

    @Override
    public void visit(MatrixTypeNode node) {
        write("|");
        node.typeNode.accept(this);
        ;
        write("|");
    }

    @Override
    public void visit(ProjectionNode node) {
        write("project ");
        write(node.numString());
        write(" from ");
        node.body.accept(this);
        ;
        write(" end");
    }

    @Override
    public void visit(ReturnNode node) {
        write("return ");
        node.value.accept(this);
        ;
        write(";");
    }

    @Override
    public void visit(ReturnVoidNode returnVoidNode) {
        write("return;");
    }

    @Override
    public void visit(SequenceNode node) {
        mark();
        Boolean first = true;
        for (ExpressionNode item : node.items) {
            if (!first)
                newline();
            first = false;
            item.accept(this);

        }
        unmark();
    }

    @Override
    public void visit(StatementNode node) {
        write("begin ");
        newlineUp();
        node.body.accept(this);
        newlineDown();
        write("end");
    }

    @Override
    public void visit(StringNode node) {
        write("\"" + node.valueString() + "\"");
    }

    @Override
    public void visit(TupleAssignmentNode node) {
        write("(");
        Boolean first = true;
        for (IdentifierNode var : node.vars) {
            if (!first)
                write(",");
            first = false;
            var.accept(this);
        }
        write(") := ");
        node.tuple.accept(this);
        write(";");
    }

    @Override
    public void visit(WhileNode node) {
        write("while ");
        node.test.accept(this);
        write(" do");
        newlineUp();
        node.body.accept(this);
        newlineDown();
    }

    @Override
    public void visit(ForNode node) {
        write("for ");
        node.var.accept(this);
        write(" <- ");
        node.items.accept(this);
        write(" do");
        newlineUp();
        node.body.accept(this);
        newlineDown();
        write("end");
    }

    @Override
    public void visit(ForTupleNode node) {

        List<String> argNames = new ArrayList<>();
        for (IdentifierNode arg : node.vars) {
            argNames.add(arg.name());
        }

        write("for (");
        write(String.join(", ", argNames));
        write(") <- ");
        node.items.accept(this);
        write(" do");
        newlineUp();
        node.body.accept(this);
        newlineDown();
        write("end");
    }

    @Override
    public void visit(BangTypeNode node) {
        out.format("%s!%s", node.indexSet().name(), node.unitVecName());
    }

    @Override
    public void visit(FunctionTypeNode node) {

        if (node.domain instanceof TypeApplicationNode
                && ((TypeApplicationNode) node.domain).op.name().equals("Tuple")) {
            out.write("(");
            out.writeCommaSeparated(((TypeApplicationNode) node.domain).args, this);
            out.write(")");
        } else {
            node.domain.accept(this);
        }
        write(" -> ");
        node.range.accept(this);
    }

    @Override
    public void visit(NumberTypeNode node) {
        write(node.number);
    }

    @Override
    public void visit(SchemaNode node) {
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
            out.write(": ");
        }
        node.type.accept(this);
    }

    @Override
    public void visit(TypeApplicationNode node) {
        node.op.accept(this);
        if (node.args.size() > 0) {
            write("(");
        }
        writeCommaSeparated(node.args);
        if (node.args.size() > 0) {
            write(")");
        }
    }

    @Override
    public void visit(TypeIdentifierNode node) {
        write(node.name());
    }

    @Override
    public void visit(TypePowerNode node) {
        node.base.accept(this);
        write("^");
        node.power.accept(this);
    }

    @Override
    public void visit(PrefixUnitTypeNode node) {
        node.prefix.accept(this);
        write(":");
        node.unit.accept(this);
    }

    @Override
    public void visit(TypeMultiplyNode node) {
        node.left.accept(this);
        write("*");
        node.right.accept(this);
    }

    @Override
    public void visit(TypeDivideNode node) {
        node.left.accept(this);
        write("/");
        node.right.accept(this);
    }

    @Override
    public void visit(TypeKroneckerNode node) {
        node.left.accept(this);
        write(" % ");
        node.right.accept(this);
    }

    @Override
    public void visit(TypePerNode node) {
        node.left.accept(this);
        write(" per ");
        node.right.accept(this);
    }

    @Override
    public void visit(NumberUnitNode node) {
        write(node.number);
    }

    @Override
    public void visit(UnitIdentifierNode node) {
        if (!node.prefix().isPresent()) {
            write(node.name());
        } else {
            write(node.prefix().get());
            write(":");
            write(node.name());
        }
    }

    @Override
    public void visit(UnitOperationNode node) {
        node.left.accept(this);
        write(node.operator);
        node.right.accept(this);
    }

    @Override
    public void visit(UnitPowerNode node) {
        node.base.accept(this);
        write("^");
        node.power.accept(this);
    }

    @Override
    public void visit(LetNode node) {

        mark();
        write("let ");

        newlineUp();

        // See remark below
        List<String> suff = new ArrayList<>();
        if (node.binding instanceof LetBindingNode binding) {
            out.write(binding.var);
            if (printVariableTypes) {
                ValueInfo info = node.valueTable().lookup(binding.var);
                write(": ");
                write(info.hasInferredType() ? info.effectiveType().pretty() : "?");
            }
            out.write(" = ");
            binding.value.accept(this);
            if (suff.size() > 0) {
                out.write(suff.get(0));
            }
        } else {
            node.binding.accept(this);
        }

        newlineDown();

        write("in");
        newlineUp();

        node.body.accept(this);

        newlineDown();

        write("end");
        unmark();
    }

    @Override
    public void visit(LetBindingNode node) {
        // Overuled above because the variable is stored as a string, and to print the
        // type we need the info and that is in the table on the let node. The other
        // let bindings find the info via the identifierNode.
        out.write(node.var);
        out.write(" = ");
        node.value.accept(this);
    }

    @Override
    public void visit(LetTupleBindingNode node) {
        write("(");
        Boolean first = true;
        for (IdentifierNode var : node.vars) {
            if (!first)
                write(",");
            first = false;
            out.write(var.name());
            if (printVariableTypes) {
                out.write(":");
                if (var.info().hasInferredType()) {
                    write(var.info().inferredType().pretty());
                } else {
                    write("?");
                }
            }
        }
        write(") = ");
        node.value.accept(this);
    }

    @Override
    public void visit(LetFunctionBindingNode node) {

        // Write the function name
        out.write(node.name.name());

        write("(");

        // Write the function parameters
        Boolean first = true;
        for (IdentifierNode arg : node.args) {
            if (!first)
                write(",");
            first = false;
            out.write(arg.name());
        }

        write(") = ");

        // Write the function body
        node.body.accept(this);
    }

    @Override
    public void visit(IdListNode node) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'visit'");
    }

    @Override
    public void visit(Documentation node) {
        out.print("doc ");
        node.id.accept(this);

        out.newlineUp();
        node.body.accept(this);
        write(";");
        out.newlineDown();
    }

    @Override
    public void visit(ClassDefinition node) {

        // Print the class definition itself
        out.print("defclass ");
        node.predicate.accept(this);
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
            out.write(": ");
        }
        out.newlineUp();

        // Print the members (indented)
        Boolean first = true;
        for (TypeAssertion member : node.members) {
            if (first) {
                first = false;
            } else {
                out.write(",");
                out.newline();
            }
            member.accept(this);
        }
        write(";");

        out.newlineDown();
    }

    @Override
    public void visit(ValueEquation node) {
        node.id.accept(this);
        out.write(" = ");
        node.body.accept(this);
    }

    @Override
    public void visit(InstanceDefinition node) {

        // Print the instance definition itself
        out.print("definstance ");
        node.predicate.accept(this);
        out.print(" ");
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
            out.write(": ");
        }

        out.newlineUp();

        // Print the members (indented)
        Boolean first = true;
        for (ValueEquation member : node.members) {
            if (first) {
                first = false;
            } else {
                out.write(",");
                out.newline();
            }
            member.accept(this);
        }
        write(";");

        out.newlineDown();
    }

    @Override
    public void visit(TypeAssertion node) {

        // Print the identifier
        node.id.accept(this);

        out.write(" :: ");

        // Print the type
        for (QuantNode quantNode : node.quantNodes) {
            quantNode.accept(this);
            out.write(": ");
        }
        node.type.accept(this);
    }

    @Override
    public void visit(QuantNode node) {

        // Print the quantifiers (for_type, etc.)
        out.write(node.kind.pretty());

        out.write(" ");

        // Write the ids
        out.writeCommaSeparated(node.ids, x -> {
            x.accept(this);
        });

        // Write the conditions, if any
        if (!node.conditions.isEmpty()) {
            out.write(" where ");
        }
        out.writeCommaSeparated(node.conditions, x -> x.accept(this));

    }

    @Override
    public void visit(TypePredicateNode node) {
        node.id.accept(this);
        write("(");
        writeCommaSeparated(node.args);
        write(")");
    }

    @Override
    public void visit(DataDefinitionNode node) {
        mark();
        write("defdata ");
        write(" TODO ");
        unmark();
    }

    @Override
    public void visit(DataQueryNode node) {
        write("TODO: DataQueryNode");
    }

    @Override
    public void visit(RecordDefinition node) {
        write("TODO: DataQueryNode");
    }

    @Override
    public void visit(ExponentNode exponentNode) {
        write("TODO: ExponentNode");
    }

    @Override
    public void visit(ComprehensionNode node) {

        // Write the leading op if it exists
        if (node.hasOperator()) {
            write(node.operator.id().get().name());
        }

        write("[ ");

        node.expression.accept(this);

        write(" | ");

        out.writeCommaSeparated(node.clauses, x -> {
            x.accept(this);
        });

        write(" ]");
    }

    @Override
    public void visit(GeneratorClause node) {
        node.id.accept(this);

        String sym = switch (node.kind) {
            case LIST -> " <- ";
            case ARRAY -> " in array ";
            case SET -> " in set ";
        };

        write(sym);

        node.expression.accept(this);
    }

    @Override
    public void visit(FilterClause node) {
        node.expression.accept(this);
    }

    @Override
    public void visit(TupleGeneratorClause tupleGeneratorClause) {
        write("TODO: comprehensionNode");
    }

    @Override
    public void visit(AssignmentClause node) {
        node.id.accept(this);

        write(" := ");

        node.value.accept(this);
    }

    @Override
    public void visit(TupleAssignmentClause tupleAssignmentClause) {
        write("TODO: comprehensionNode");
    }

    @Override
    public void visit(ListLiteralNode node) {
        write("[");
        writeCommaSeparated(node.elements);
        write("]");
    }

    @Override
    public void visit(SetLiteralNode node) {
        write("{");
        writeCommaSeparated(node.elements);
        write("}");
    }

}
