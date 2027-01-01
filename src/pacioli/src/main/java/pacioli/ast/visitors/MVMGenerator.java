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

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

import pacioli.ast.Node;
import pacioli.ast.Traversal;
import pacioli.ast.definition.Toplevel;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.AssignmentNode;
import pacioli.ast.expression.BranchNode;
import pacioli.ast.expression.ConstNode;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.DataQueryNode;
import pacioli.ast.expression.ExpressionNode;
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
import pacioli.ast.expression.ForNode.Kind;
import pacioli.ast.unit.NumberUnitNode;
import pacioli.ast.unit.UnitIdentifierNode;
import pacioli.ast.unit.UnitOperationNode;
import pacioli.ast.unit.UnitPowerNode;
import pacioli.compiler.CompilationSettings;
import pacioli.compiler.PacioliException;
import pacioli.compiler.Printer;
import pacioli.symboltable.SymbolTable;
import pacioli.symboltable.info.IndexSetInfo;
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
import pacioli.types.ast.TypeNode;
import pacioli.types.ast.TypePerNode;
import pacioli.types.ast.TypePowerNode;
import pacioli.types.type.matrix.MatrixBase;
import pacioli.types.type.matrix.MatrixType;
import uom.Fraction;
import uom.Unit;

public class MVMGenerator implements Traversal {

    // Members
    final CompilationSettings settings;
    final Printer out;

    static final String BASE_PREFIX = "_base_";

    static private String baseGlobal(String name) {
        return ValueInfo.global(BASE_PREFIX + "base", name);
    }

    // Constructor
    public MVMGenerator(Printer printWriter, CompilationSettings settings) {
        out = printWriter;
        this.settings = settings;
    }

    // Unit compilation
    public static <B extends MatrixBase> String compileUnitToMVM(Unit<B> unit) {
        return unit.fold(new UnitMVMCompiler<B>());
    }

    // UNITTODO
    static class UnitMVMCompiler<B extends MatrixBase> implements Unit.Fold<B, String> {

        @Override
        public String map(B base) {
            return base.asMVMUnit(null);
        }

        @Override
        public String mult(String x, String y) {
            return String.format("unit_mult(%s, %s)", x, y);
        }

        @Override
        public String expt(String x, Fraction n) {
            return String.format("unit_expt(%s, %s)", x, n);
        }

        @Override
        public String one() {
            return "unit(\"\")";
        }
    }

    // Visitors

    @Override
    public void traverse(Toplevel node) {
        out.print("print ");
        node.body.accept(this);
        out.print(";\n");
        out.newline();
    }

    @Override
    public void traverse(ApplicationNode node) {

        out.mark();

        // Fixme
        if (settings.isDebugOn() && node.function instanceof IdentifierNode) {
            // if (false && node.function instanceof IdentifierNode) {
            IdentifierNode id = (IdentifierNode) node.function;
            String stackText = id.name();
            String fullText = node.location().description();
            boolean traceOn = settings.isTracing(id.name());
            out.format("application_debug(\"%s\", \"%s\", \"%s\", ", escapeString(stackText), escapeString(fullText),
                    traceOn);
            id.accept(this);
            // boolean traceOn = settings.trace(id.fullName());
            // out.format("application_debug(\"%s\", \"%s\", \"%s\", %s%s)",
            // escapeString(stackText), escapeString(fullText), traceOn, code, args);
        } else {
            out.write("application(");
            out.newlineUp();
            node.function.accept(this);
        }
        for (Node arg : node.arguments) {
            out.write(", ");
            out.newline();
            arg.accept(this);
        }
        out.write(")");
        out.unmark();
    }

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
        out.format("application(var(\"%s\"), var(\"", baseGlobal("_ref_set"));
        out.print(node.var.name());
        out.print("\"), ");
        node.value.accept(this);
        out.print(")");
    }

    @Override
    public void traverse(BranchNode node) {
        out.write("if(");
        node.test.accept(this);
        out.write(", ");
        node.positive.accept(this);
        out.write(", ");
        node.negative.accept(this);
        out.write(")");
    }

    @Override
    public void traverse(ConstNode node) {
        out.format("const(\"%s\")", escapeString(node.valueString()));
    }

    @Override
    public void traverse(ConversionNode node) {
        if (node.typeNode.evalType() instanceof MatrixType matrixType) {
            out.write("matrix_constructor(\"conversion\", ");
            out.print(matrixType.asMVMShape(settings));
            out.write(")");
        }
    }

    @Override
    public void traverse(IdentifierNode node) {

        ValueInfo info = node.info();

        String full = info.isGlobal() ? ValueInfo.global(info.generalInfo().module(), node.name())
                : node.name();

        if (node.info().isRef()) {
            out.format("application(var(\"%s\"), var(\"%s\"))", baseGlobal("_ref_get"), full);
        } else {
            out.format("var(\"%s\")", full);
        }
    }

    @Override
    public void traverse(IfStatementNode node) {
        out.write("if(");
        node.getMainCase().condition().accept(this);
        out.write(", ");
        node.getMainCase().body().accept(this);
        out.write(", ");

        int n = 0;

        for (IfStatementNode.Case clause : node.getOtherCases()) {
            out.write("if(");
            clause.condition().accept(this);
            out.write(", ");
            clause.body().accept(this);
            out.write(", ");

            n++;
        }

        node.getDefaultSequence().accept(this);

        out.write(")".repeat(n + 1));
    }

    @Override
    public void traverse(KeyNode node) {
        out.write("key(");
        int size = node.width();
        for (int i = 0; i < size; i++) {
            if (0 < i) {
                out.write(", ");
            }
            IndexSetInfo info = node.getInfo(i);
            // out.write("\"" + info.definition.globalName() + "\"");
            out.write("\"" + info.globalName() + "\"");
            out.write(", ");
            out.write("\"" + node.keys.get(i).name() + "\"");
        }
        out.write(")");
    }

    @Override
    public void traverse(LambdaNode node) {
        List<String> quoted = new ArrayList<String>();
        if (node.varArgs) {
            if (node.arguments.size() == 1) {
                quoted.add("\"" + node.arguments.get(0) + "\"");
            } else {
                throw new PacioliException(node.location(), "Varargs function must have 1 argument (for now), got %s",
                        node.arguments.size());
            }
        } else {
            for (String arg : node.arguments) {
                quoted.add("\"" + arg + "\"");
            }
        }
        String args = String.join(", ", quoted);
        out.print("lambda ");
        if (!node.varArgs) {
            out.print("(");
        }
        out.print(args);
        if (!node.varArgs) {
            out.print(")");
        }
        out.newlineUp();
        node.expression.accept(this);
        out.newlineDown();
    }

    @Override
    public void traverse(MatrixLiteralNode node) {

        if (node.typeNode.evalType() instanceof MatrixType type) {
            // Write the opening of the literal
            out.write("literal_matrix(");

            out.print(type.asMVMShape(settings));

            out.write(", ");

            // Write the elements.
            for (MatrixLiteralNode.PositionedValueDecl decl : node.positionedValueDecls()) {
                out.format(" %s %s \"%s\",", decl.row, decl.column, decl.valueDecl.value);
            }

            // Write the closing of the literal
            out.format(")");
        }
    }

    @Override
    public void traverse(MatrixTypeNode node) {
        try {
            MatrixType type = node.evalType();
            out.write("matrix_constructor(\"ones\", ");
            // out.print(type.compileToMVM(settings));
            out.print(type.asMVMShape(settings));
            out.write(")");
        } catch (PacioliException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public void traverse(ProjectionNode node) {
        throw new RuntimeException("todo: MVM code generation for ProjectionNode");
    }

    @Override
    public void traverse(ReturnNode node) {
        out.format("application(var(\"%s\"), var(\"$result\"), ", baseGlobal("_throw_result"));
        node.value.accept(this);
        out.print(")");
    }

    @Override
    public void traverse(ReturnVoidNode node) {
        out.format("application(var(\"%s\"), var(\"$result\"), ", baseGlobal("_throw_void"));
        // Quick fix for node.value.accept(this); above
        out.format("application(var(\"%s_void\"))", BASE_PREFIX);
        out.print(")");
    }

    @Override
    public void traverse(SequenceNode node) {

        if (node.items.isEmpty()) {
            out.write("application(var(\"_base_system__skip\"))");
        } else {
            Integer n = node.items.size();
            out.mark();
            for (int i = 0; i < n - 1; i++) {
                out.format("application(var(\"%s\"), ", baseGlobal("_seq"));
                out.newlineUp();
                node.items.get(i).accept(this);
                out.print(", ");
                out.newline();

            }
            node.items.get(n - 1).accept(this);
            for (int i = 0; i < n - 1; i++) {
                out.print(")");
            }
            out.unmark();
        }
    }

    @Override
    public void traverse(StatementNode node) {

        out.mark();

        // Find all assigned variables
        Set<IdentifierNode> assignedVariables = node.body.locallyAssignedVariables();

        List<String> args = new ArrayList<String>();
        List<IdentifierNode> ids = new ArrayList<IdentifierNode>();
        for (IdentifierNode id : assignedVariables) {
            String name = id.name();
            if (!args.contains(name)) {
                args.add(name);
                ids.add(id);
            }
        }

        // A lambda to bind the result place and the assigned variables places
        out.print("application(lambda (");

        // Write the result lambda param
        out.print("\"$result\"");

        // Write the other lambda params
        for (IdentifierNode id : ids) {
            assert (id.info() != null);
            out.print(", ");
            out.print("\"");
            out.print(id.name());
            out.print("\"");
        }
        out.print(")");

        out.newlineUp();

        // A catch to get the result
        String catcher = node.isVoid() ? "_catch_void" : "_catch_result";
        out.format("application(var(\"%s\"),", baseGlobal(catcher));

        out.newlineUp();

        // Catch expect a lambda
        out.print("lambda ()");

        out.newlineUp();

        // The body
        node.body.accept(this);
        out.print(",");

        out.newline();

        // Catch's second argument is the place name
        out.print("var(\"$result\")");

        // Close the catch application
        out.print("), ");

        out.newlineDown();

        // The initial result place
        out.format("application(var(\"%s\"))", baseGlobal("_empty_ref"));

        for (IdentifierNode id : ids) {
            out.print(", ");
            if (node.shadowed.contains(id.name())) {
                if (node.shadowed.lookup(id.name()).isRef()) {
                    out.format("application(var(\"%s\"), application(var(\"%s\"), var(\"",
                            baseGlobal("_new_ref"),
                            baseGlobal("_ref_get"));
                    out.print(id.name());
                    out.print("\")))");
                } else {
                    out.format("application(var(\"%s\"), var(\"", baseGlobal("_new_ref"));
                    out.print(id.name());
                    out.print("\"))");
                }
            } else {
                out.format("application(var(\"%s\"))", baseGlobal("_empty_ref"));
            }
        }

        // Close the lambda application
        out.print(")");

        out.unmark();
    }

    @Override
    public void traverse(StringNode node) {
        out.format("string(\"%s\")", escapeString(node.valueString()));
    }

    @Override
    public void traverse(TupleAssignmentNode node) {

        // Some tuple properties
        List<IdentifierNode> vars = node.vars;
        Integer size = vars.size();

        assert (0 < size); // het 'skip' statement als 0

        // Create a list of fresh names for the assigned names
        final List<String> names = new ArrayList<String>();
        for (IdentifierNode id : vars) {
            names.add(id.name());
        }
        final List<String> freshNames = SymbolTable.freshNames(names);

        // Create an application of apply to a lambda with two arguments:
        // the fresh names and the tuple. The freshnames get bound to the
        // tuple elements and are used in the lambda body to assign the
        // variables. The lambda body is a sequence of these assignments.
        out.mark();
        out.format("application(var(\"%s\"), lambda (", baseGlobal("apply"));

        // The lambda arguments
        Boolean first = true;
        for (String name : freshNames) {
            if (!first)
                out.print(", ");
            out.print("\"");
            out.print(name);
            out.print("\"");
            first = false;
        }
        out.print(")");

        out.newlineUp();

        // The sequence of assignments
        for (int i = 0; i < size; i++) {
            if (i < size - 1)
                out.format("application(var(\"%s\"), ", baseGlobal("_seq"));
            out.format("application(var(\"%s\"), var(\"", baseGlobal("_ref_set"));
            out.print(names.get(i));
            out.print("\"), var(\"");
            out.print(freshNames.get(i));
            out.print("\"))");
            if (i < size - 1)
                out.print(",");
            out.newline();
        }

        // Close the sequences
        for (int i = 0; i < size - 1; i++) {
            out.print(")");
        }

        out.print(", ");
        node.tuple.accept(this);

        // Close the apply
        out.print(")");

        out.unmark();

    }

    @Override
    public void traverse(WhileNode node) {
        out.mark();
        out.format("application(var(\"%s\"),", baseGlobal("_while"));
        out.newlineUp();
        out.print("lambda () ");
        out.newlineUp();
        node.test.accept(this);
        out.print(",");
        out.newlineDown();
        out.print("lambda ()");
        out.newlineUp();
        node.body.accept(this);
        out.print(")");
        out.unmark();
    }

    @Override
    public void traverse(ForNode node) {

        String op = node.kind.equals(Kind.LIST) ? "_for" : (node.kind.equals(Kind.SET) ? "_for_set" : "_for_array");

        out.mark();
        out.format("application(var(\"%s\"),", baseGlobal(op));
        node.items.accept(this);
        out.print(",");
        node.bodyAsLambda().accept(this);
        out.print(")");
        out.unmark();
    }

    @Override
    public void traverse(ForTupleNode node) {

        String op = node.kind.equals(Kind.LIST) ? "_for" : (node.kind.equals(Kind.SET) ? "_for_set" : "_for_array");

        out.mark();
        out.format("application(var(\"%s\"),", baseGlobal(op));
        node.items.accept(this);
        out.print(",");
        node.bodyAsLambda().accept(this);
        out.print(")");
        out.unmark();
    }

    @Override
    public void traverse(BangTypeNode node) {
        out.write("bang_shape(\"");
        // node.indexSet.accept(this);
        out.write(node.indexSet().info().globalName());
        out.write("\", \"");
        if (node.unit().isPresent()) {
            // out.write(node.indexSet.info.name());
            // out.write("!");
            out.write(node.unit().get().info().name());
            // node.unit.get().accept(this);
        }
        out.write("\")");
    }

    @Override
    public void traverse(FunctionTypeNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
        node.domain.accept(this);
        node.range.accept(this);
    }

    @Override
    public void traverse(NumberTypeNode node) {
        // if (true) throw new RuntimeException(String.format("to mvm generate: %s",
        // node.getClass()));
        // out.write(node.number);
        out.write("scalar_shape(unit(\"\"))");
    }

    @Override
    public void traverse(SchemaNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
    }

    @Override
    public void traverse(TypeApplicationNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
        node.op.accept(this);
        for (TypeNode arg : node.args) {
            arg.accept(this);
        }
    }

    @Override
    public void traverse(TypeIdentifierNode node) {
        out.write("scalar_shape(unit(\"");
        // out.write("\"");
        out.write(node.name());
        out.write("\"))");
        // out.write("\"");
    }

    @Override
    public void traverse(TypePowerNode node) {
        // if (true) throw new RuntimeException(String.format("to mvm generate: %s",
        // node.getClass()));
        out.format("shape_expt(");
        node.base.accept(this);
        out.format(", ");
        out.write(node.power.number);
        out.format(")");
    }

    @Override
    public void traverse(PrefixUnitTypeNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
    }

    @Override
    public void traverse(TypeMultiplyNode node) {
        out.write("shape_binop(\"multiply\", ");
        node.left.accept(this);
        out.write(", ");
        node.right.accept(this);
        out.write(")");
    }

    @Override
    public void traverse(TypeDivideNode node) {
        out.write("shape_binop(\"divide\", ");
        node.left.accept(this);
        out.write(", ");
        node.right.accept(this);
        out.write(")");
        /*
         * if (true) throw new RuntimeException(String.format("to mvm generate: %s",
         * node.getClass()));
         * node.left.accept(this);
         * node.right.accept(this);
         */
    }

    @Override
    public void traverse(TypeKroneckerNode node) {
        out.write("shape_binop(\"kronecker\", ");
        node.left.accept(this);
        out.write(", ");
        node.right.accept(this);
        out.write(")");
    }

    @Override
    public void traverse(TypePerNode node) {
        out.write("shape_binop(\"per\", ");
        node.left.accept(this);
        out.write(", ");
        node.right.accept(this);
        out.write(")");
    }

    @Override
    public void traverse(NumberUnitNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
    }

    @Override
    public void traverse(UnitIdentifierNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
    }

    @Override
    public void traverse(UnitOperationNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
        node.left.accept(this);
        node.right.accept(this);
    }

    @Override
    public void traverse(UnitPowerNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));
        node.base.accept(this);
    }

    @Override
    public void traverse(LetNode node) {
        node.asApplication().accept(this);
    }

    @Override
    public void traverse(DataQueryNode node) {
        if (true)
            throw new RuntimeException(String.format("to mvm generate: %s", node.getClass()));

    }

    @Override
    public void traverse(ListLiteralNode node) {
        for (ExpressionNode element : node.elements) {
            out.format("application(var(\"%ssystem__add_mut\"), ", BASE_PREFIX);
            out.newline();
        }
        out.format("application(var(\"%slist_empty_list\"))", BASE_PREFIX);
        for (ExpressionNode element : node.elements) {
            out.write(", ");
            out.newline();
            element.accept(this);
            out.write(")");
        }

    }

    @Override
    public void traverse(SetLiteralNode node) {
        for (ExpressionNode element : node.elements) {
            out.format("application(var(\"%ssystem__adjoin_mut\"), ", BASE_PREFIX);
            out.newline();
        }
        out.format("application(var(\"%sset_empty_set\"))", BASE_PREFIX);
        for (ExpressionNode element : node.elements) {
            out.write(", ");
            out.newline();
            element.accept(this);
            out.write(")");
        }

    }
}
