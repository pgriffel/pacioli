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

import java.io.StringWriter;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import pacioli.ast.Node;
import pacioli.ast.Traversal;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.AssignmentNode;
import pacioli.ast.expression.BranchNode;
import pacioli.ast.expression.ConstNode;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.ForNode;
import pacioli.ast.expression.ForTupleNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IfStatementNode;
import pacioli.ast.expression.KeyNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.ListLiteralNode;
import pacioli.ast.expression.SetLiteralNode;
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
import pacioli.compiler.CompilationSettings;
import pacioli.compiler.PacioliException;
import pacioli.compiler.Printer;
import pacioli.symboltable.info.ValueInfo;
import pacioli.types.type.matrix.MatrixType;

public class JSGenerator implements Traversal {

    final Printer out;

    final CompilationSettings settings;

    public JSGenerator(Printer printWriter, CompilationSettings settings) {
        out = printWriter;
        this.settings = settings;
    }

    private static int counter = 0;

    private static String freshName(String prefix) {
        return prefix + counter++;
    }

    // Visitors

    @Override
    public void traverse(ApplicationNode node) {

        out.mark();

        if (node.function instanceof IdentifierNode funId && funId.isGlobal()) {
            out.format("Pacioli.%s", funId.info().globalName());
        } else {
            out.print("(");
            node.function.accept(this);
            out.print(")");
        }

        out.write("(");
        out.newlineUp();
        Boolean sep = false;
        for (Node arg : node.arguments) {
            if (sep) {
                out.write(", ");
                out.newline();
            } else {
                sep = true;
            }
            arg.accept(this);
        }
        out.write(")");
        out.unmark();
    }

    // private String escapeString(String in) {
    // // Quick fix for the debug option for string literals
    // return in.replaceAll("\"", "\\\\\"");
    // }
    public static String escapeString(String in) {
        // Quick fix for the debug option for string literals
        // return in.replaceAll("\"", "\\\\\"");

        return in.replace("\\", "\\\\")
                .replace("\t", "\\t")
                .replace("\b", "\\b")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\f", "\\f")
                // .replace("\'", "\\'")
                .replace("\"", "\\\"");
    }

    @Override
    public void traverse(AssignmentNode node) {
        out.print("lcl_" + node.var.name());
        out.print(" = ");
        node.value.accept(this);
        out.print(";");
    }

    @Override
    public void traverse(BranchNode node) {
        out.write("(");
        node.test.accept(this);
        out.write(" ? ");
        node.positive.accept(this);
        out.write(" : ");
        node.negative.accept(this);
        out.write(" )");
    }

    @Override
    public void traverse(ConstNode node) {
        String value = node.valueString();
        if (value.equals("true") || value.equals("false")) {
            out.format("%s", value);
        } else {
            out.format("Pacioli._const(%s)", value);
        }
    }

    @Override
    public void traverse(ConversionNode node) {
        // TODO: reconnect the runtime function to compute conversion. Currently
        // they are computed compile time, but now shape is available at runtime.
        // TODO: should this type be reduced?

        // out.format("Pacioli.conversionNumbers(%s)",
        // node.typeNode.evalType().compileToJS());
        throw new RuntimeException("not used");
    }

    @Override
    public void traverse(IdentifierNode node) {
        ValueInfo info = node.info();

        String full = info.isGlobal()
                ? "Pacioli.fetchValue('" + info.generalInfo().module() + "', '" + node.name() + "')"
                : "lcl_" + node.name();

        if (node.info().isRef() && false) {
            out.format("Pacioli.%s(%s)", ValueInfo.global("$base_base", "_ref_get"), full);
        } else {
            out.format("%s", full);
        }
    }

    @Override
    public void traverse(IfStatementNode node) {
        out.write("if (");
        node.getMainCase().condition().accept(this);
        out.write(") {");
        out.newlineUp();
        node.getMainCase().body().accept(this);
        out.newlineDown();

        for (IfStatementNode.Case clause : node.getOtherCases()) {
            out.write("} else if (");
            clause.condition().accept(this);
            out.write(") {");
            out.newlineUp();
            clause.body().accept(this);
            out.newlineDown();
        }

        if (node.getDefault().isPresent()) {
            out.write("} else {");
            out.newlineUp();
            node.getDefault().get().accept(this);
            out.newlineDown();
        }

        out.write("}");
    }

    @Override
    public void traverse(KeyNode node) {
        StringBuilder builder = new StringBuilder();

        builder.append("Pacioli._coords(");

        builder.append(node.position());

        builder.append(",");

        builder.append(node.size());

        builder.append(",[");

        for (int i = 0; i < node.keys.size(); i++) {
            if (0 < i) {
                builder.append(",");
            }
            builder.append("['");
            builder.append(node.keys.get(i).name());
            builder.append("','");
            builder.append(node.getInfo(i).globalName());
            builder.append("']");
        }

        builder.append("])");

        out.print(builder.toString());
    }

    @Override
    public void traverse(LambdaNode node) {
        List<String> quoted = new ArrayList<String>();
        String varArgsVar = "";
        if (node.varArgs) {
            if (node.arguments.size() == 1) {
                varArgsVar = freshName("va");
                quoted.add("..." + varArgsVar);
            } else {
                throw new PacioliException(node.location(), "Varargs lambda must have 1 argument");
            }
        } else {
            for (String arg : node.arguments) {
                quoted.add("lcl_" + arg + "");
            }
        }
        String args = String.join(", ", quoted);
        out.write("function (");
        out.write(args);
        out.write(") { ");
        if (node.varArgs) {
            out.write("const " + "lcl_" + node.arguments.get(0) + " = Pacioli.tagList(" + varArgsVar + ");");
        }
        out.write(" return ");
        node.expression.accept(this);
        out.write(";");
        out.write("}");
    }

    @Override
    public void traverse(MatrixLiteralNode node) {

        // assert(node.values.size() > 0);

        // see mvm generator!!!
        StringBuilder builder = new StringBuilder();
        String sep = "";

        for (MatrixLiteralNode.PositionedValueDecl decl : node.positionedValueDecls()) {
            builder.append(sep);
            builder.append("[");
            builder.append(decl.row);
            builder.append(",");
            builder.append(decl.column);
            builder.append(",");
            builder.append(decl.valueDecl.value);
            builder.append("]");
            sep = ",";
        }

        out.format("Pacioli._mat([%s], %s)",
                builder.toString(),
                node.evalType().asJSShapeParameters(settings));
    }

    @Override
    public void traverse(MatrixTypeNode node) {

        // TODO: should this type be reduced?
        MatrixType type = node.evalType();

        out.print("Pacioli._unitmat(");
        out.print(type.asJSShapeParameters(settings));
        out.print(")");
    }

    @Override
    public void traverse(ProjectionNode node) {
        assert (node.type != null);
        out.write("Pacioli.projectNumbers(");
        node.body.accept(this);
        out.write(", ");
        // FIXME. The .param part is a leftover. Was already broken when
        // asJSShapeParameters was introduced
        out.format("%s.param", node.type.asJSShapeParameters(settings));
        out.write(", ");
        out.format("[%s]", node.numString());
        out.write(")");
    }

    @Override
    public void traverse(ReturnNode node) {
        out.write("return ");
        node.value.accept(this);
        out.write(";");
        out.newline();
    }

    @Override
    public void traverse(ReturnVoidNode node) {
        out.write("return VOID;");
    }

    @Override
    public void traverse(SequenceNode node) {

        Integer n = node.items.size();

        for (int i = 0; i < n; i++) {
            node.items.get(i).accept(this);
            out.newline();

        }
    }

    @Override
    public void traverse(StatementNode node) {

        out.mark();

        // Find all assigned variables
        Set<String> assignedVariables = new HashSet<>();
        for (IdentifierNode id : node.body.locallyAssignedVariables()) {
            assignedVariables.add(id.name());
        }

        List<String> shadowed = new ArrayList<>();
        List<String> nonShadowed = new ArrayList<>();

        for (String id : assignedVariables) {
            if (node.shadowed.contains(id)) {
                shadowed.add("lcl_" + id);
            } else {
                nonShadowed.add("lcl_" + id);
            }
        }

        // A lambda to bind the shadowed variables
        out.write("((");
        out.write(String.join(", ", shadowed));
        out.write(") => {");
        out.newline();

        for (String id : nonShadowed) {
            out.write("let " + id);
            out.write(";");
            out.newline();
        }

        // The body
        node.body.accept(this);
        out.newline();

        // Close the lambda application
        out.write("})(");
        out.write(String.join(", ", shadowed));
        out.write(")");

        out.unmark();
    }

    @Override
    public void traverse(StringNode node) {
        StringWriter writer = new StringWriter();
        writer.write("\"");
        writer.write(escapeString(node.valueString()));
        writer.write("\"");
        out.print(writer.toString());
    }

    @Override
    public void traverse(TupleAssignmentNode node) {

        final List<String> names = new ArrayList<String>();
        for (IdentifierNode id : node.vars) {
            names.add("lcl_" + id.name());
        }

        out.write("[");
        out.write(String.join(",", names));
        out.write("] = ");
        node.tuple.accept(this);
        out.write(".items;");
        out.newline();
    }

    @Override
    public void traverse(WhileNode node) {
        out.mark();
        out.format("while (");
        node.test.accept(this);
        out.write(") {");
        out.newlineUp();
        node.body.accept(this);
        out.newlineDown();
        out.write("}");
        out.newline();
        out.unmark();
    }

    @Override
    public void traverse(ForNode node) {
        out.mark();
        out.write("for (let ");
        out.write("lcl_" + node.var.name());
        out.write(" of ");
        node.items.accept(this);
        out.write(".items) {");
        out.newlineUp();
        node.body.accept(this);
        out.newlineDown();
        out.write("}");
        out.unmark();

    }

    @Override
    public void traverse(ForTupleNode node) {

        final List<String> names = new ArrayList<String>();

        for (IdentifierNode id : node.vars) {
            names.add("lcl_" + id.name());
        }

        String var = freshName("tv");

        out.mark();
        out.write("for(const ");
        out.write(var);
        out.write(" of (");
        node.items.accept(this);
        out.write(".items)) {");
        out.newlineUp();
        out.write("const [");
        out.write(String.join(",", names));
        out.write("] =");
        out.write(var);
        out.write(".items;");
        out.newline();
        node.body.accept(this);
        out.newlineDown();
        out.write("}");
        out.unmark();
    }

    @Override
    public void traverse(LetNode node) {
        node.asApplication().accept(this);
    }

    @Override
    public void traverse(ListLiteralNode node) {
        out.write("Pacioli.tagList([");
        Boolean sep = false;
        for (Node arg : node.elements) {
            if (sep) {
                out.write(", ");
                out.newline();
            } else {
                sep = true;
            }
            arg.accept(this);
        }
        out.write("])");
    }

    @Override
    public void traverse(SetLiteralNode node) {
        out.write("Pacioli.tagSet([");
        Boolean sep = false;
        for (Node arg : node.elements) {
            if (sep) {
                out.write(", ");
                out.newline();
            } else {
                sep = true;
            }
            arg.accept(this);
        }
        out.write("])");
    }
}
