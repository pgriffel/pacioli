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

import pacioli.ast.IdentityVisitor;
import pacioli.ast.Traversal;
import pacioli.ast.definition.Toplevel;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.AssignmentNode;
import pacioli.ast.expression.BranchNode;
import pacioli.ast.expression.ConstNode;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IfStatementNode;
import pacioli.ast.expression.KeyNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.MatrixTypeNode;
import pacioli.ast.expression.ProjectionNode;
import pacioli.ast.expression.ReturnNode;
import pacioli.ast.expression.SequenceNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.expression.StringNode;
import pacioli.ast.expression.TupleAssignmentNode;
import pacioli.ast.expression.WhileNode;
import pacioli.ast.unit.NumberUnitNode;
import pacioli.ast.unit.UnitIdentifierNode;
import pacioli.ast.unit.UnitOperationNode;
import pacioli.ast.unit.UnitPowerNode;
import pacioli.compiler.CompilationSettings;
import pacioli.compiler.PacioliException;
import pacioli.compiler.Printer;
import pacioli.symboltable.info.ValueInfo;
import pacioli.types.ast.BangTypeNode;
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

public class PythonGenerator implements Traversal {

    Printer out;
    CompilationSettings settings;

    private static int counter;

    public PythonGenerator(Printer printWriter, CompilationSettings settings) {
        out = printWriter;
        this.settings = settings;
    }

    private static String freshName() {
        return "fresh_" + counter++;
    }

    @Override
    public void traverse(Toplevel node) {
        out.newline();
        out.write("glbl_base_print(");
        node.body.accept(this);
        out.write(")");
        out.newline();
    }

    @Override
    public void traverse(ApplicationNode node) {
        if (node.hasName("nmode")) {
            ValueInfo info = node.id().info();
            out.write(info.globalName().toLowerCase());
            out.write("(");
            // out.writeCommaSeparated(node.arguments, this);
            out.write(",");
            out.format("%s", node.nmodeShape);
            out.write(")");
        } else {
            if (node.isGlobal()) {
                out.write(node.id().info().globalName().toLowerCase());
            } else {
                node.function.accept(this);
            }
            out.write("(");
            // out.writeCommaSeparated(node.arguments, this);
            out.write(")");
        }
    }

    @Override
    public void traverse(AssignmentNode node) {
        out.format("%s = ", node.var.name());
        node.value.accept(this);
    }

    @Override
    public void traverse(BranchNode node) {
        // out.write("_if(");
        // node.test.accept(this);
        // out.write(", lambda : ");
        // node.positive.accept(this);
        // out.write(", lambda : ");
        // node.negative.accept(this);
        // out.format(")");
        out.write("(");
        node.positive.accept(this);
        out.write(" if ");
        node.test.accept(this);
        out.write(" else ");
        node.negative.accept(this);
        out.format(")");
    }

    @Override
    public void traverse(ConstNode node) {
        if (node.valueString().equals("true")) {
            out.format("%s", "True");
        } else if (node.valueString().equals("false")) {
            out.format("%s", "False");
        } else {
            out.format("np.array([[%s]])", node.valueString());
        }
    }

    @Override
    public void traverse(ConversionNode node) {
        throw new RuntimeException("No dynamic conversions in MATLAB",
                new PacioliException(node.location(), "The type %s is not closed", node.typeNode.pretty()));
    }

    @Override
    public void traverse(IdentifierNode node) {
        if (node.isGlobal()) {
            if (!node.info().isFunction()) {
                out.write("fetch_global(\"");
                out.write(node.info().globalName().toLowerCase());
                out.write("\")");
            } else {
                out.write(node.info().globalName().toLowerCase());
            }
        } else {
            out.write(node.name().toLowerCase());
        }
    }

    @Override
    public void traverse(IfStatementNode node) {
        out.write("FIXME");
        // out.write("if (");
        // node.test.accept(this);
        // out.write("): ");
        // out.newlineUp();
        // node.positive.accept(this);
        // out.write("");
        // out.newlineDown();
        // out.write("else:");
        // out.newlineUp();
        // node.negative.accept(this);
        // out.write("");
        // out.newlineDown();
        // // out.write("endif");
    }

    @Override
    public void traverse(KeyNode node) {
        out.format("(%s,%s)", node.position(), node.size());
    }

    @Override
    public void traverse(LambdaNode node) {
        List<String> args = new ArrayList<String>();
        for (String arg : node.arguments) {
            args.add(arg.toLowerCase());
        }
        out.write("(lambda ");
        // out.writeStringsCommaSeparated(args, this);
        out.write(": ");
        node.expression.accept(this);
        out.format(")");
    }

    @Override
    public void traverse(MatrixLiteralNode node) {

        int nrRows = node.rowDim.size();
        int nrColumns = node.columnDim.size();

        String[][] valueArray = new String[nrRows][nrColumns];
        for (MatrixLiteralNode.PositionedValueDecl decl : node.positionedValueDecls()) {
            valueArray[decl.row][decl.column] = decl.valueDecl.value;
        }

        String matrix = "np.array([";
        String sep = "";

        for (int i = 0; i < nrRows; i++) {

            matrix += sep + "";

            String sep2 = "[";
            for (int j = 0; j < nrColumns; j++) {

                String num = valueArray[i][j];
                if (num == null) {
                    num = "0";
                }

                matrix += sep2 + num;
                sep2 = ",";
            }
            matrix += "]";
            sep = ",";
        }
        matrix += "])";
        out.write(matrix);
    }

    @Override
    public void traverse(MatrixTypeNode node) {
        out.format("np.ones([%s, %s])", node.rowDim.size(), node.columnDim.size());
    }

    @Override
    public void traverse(ProjectionNode node) {
        out.format("%s", node.getClass());
        // old (wrong) code
        // return String.format("(@(%s) %s)", numString(), body.compileToMATLAB());

    }

    @Override
    public void traverse(ReturnNode node) {
        out.write("return ");
        node.value.accept(this);
        out.newline();
        // out.write("return");

    }

    @Override
    public void traverse(SequenceNode node) {
        for (ExpressionNode item : node.items) {
            item.accept(this);
            // out.write(";");
            out.newline();
        }
    }

    @Override
    public void traverse(StatementNode node) {
        node.body.accept(this);

    }

    @Override
    public void traverse(StringNode node) {
        out.format("\"%s\"", node.valueString());
    }

    @Override
    public void traverse(TupleAssignmentNode node) {
        String tmpVar = freshName();
        out.format("%s = ", tmpVar);
        node.tuple.accept(this);
        int i = 0;
        for (IdentifierNode var : node.vars) {
            out.newline();
            out.format("%s = %s[%s]", var.name(), tmpVar, i++);
        }
    }

    @Override
    public void traverse(WhileNode node) {
        out.write("while (");
        node.test.accept(this);
        out.write("):");
        out.newlineUp();
        node.body.accept(this);
        out.newlineDown();
        // out.write("endwhile");

    }

    @Override
    public void traverse(BangTypeNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(FunctionTypeNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(NumberTypeNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(SchemaNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypeApplicationNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypeIdentifierNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypePowerNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(PrefixUnitTypeNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypeMultiplyNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypeDivideNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypeKroneckerNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(TypePerNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(NumberUnitNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(UnitIdentifierNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(UnitOperationNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(UnitPowerNode node) {
        out.format("%s", node.getClass());

    }

    @Override
    public void traverse(LetNode node) {
        node.asApplication().accept(this);
    }

}
