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

package pacioli.types.visitors;

import java.util.List;
import java.util.Stack;
import pacioli.compiler.Printer;
import pacioli.compiler.CompilationSettings.Target;
import pacioli.types.TypeVisitor;
import pacioli.types.type.FunctionType;
import pacioli.types.type.IndexSetVar;
import pacioli.types.type.OperatorConst;
import pacioli.types.type.OperatorVar;
import pacioli.types.type.ParametricType;
import pacioli.types.type.Quant;
import pacioli.types.type.Schema;
import pacioli.types.type.TypeIdentifier;
import pacioli.types.type.TypeObject;
import pacioli.types.type.TypePredicate;
import pacioli.types.type.TypeVar;
import pacioli.types.type.matrix.IndexList;
import pacioli.types.type.matrix.IndexType;
import pacioli.types.type.matrix.MatrixBase;
import pacioli.types.type.matrix.MatrixType;
import pacioli.types.type.matrix.ScalarUnitVar;
import pacioli.types.type.matrix.VectorUnitVar;
import uom.Fraction;
import uom.Unit;

/**
 * WIP. Alternative for pretty printing via the devaluator.
 */
public class LeanPrinter implements TypeVisitor {

    private final Printer out;
    private final Target target;

    private Stack<Integer> precedenceStack = new Stack<Integer>();

    public LeanPrinter(Printer printer, Target target) {
        this.out = printer;
        this.target = target;

        precedenceStack.push(0);
    }

    // Operators:
    // 1 ->
    // 2 ×
    // 3 * /
    // 4 %
    private void writeOperation(
            TypeObject left,
            TypeObject right,
            String operator,
            Integer operatorPrecedence,
            Integer parentPrecedence) {

        if (parentPrecedence >= operatorPrecedence) {
            out.write("(");
        }

        this.precedenceStack.push(operatorPrecedence - 1);
        left.accept(this);
        this.precedenceStack.pop();

        out.write(" ");
        out.write(operator);
        out.write(" ");

        this.precedenceStack.push(operatorPrecedence);
        right.accept(this);
        this.precedenceStack.pop();

        if (parentPrecedence >= operatorPrecedence) {
            out.write(")");
        }
    }

    @Override
    public void visit(FunctionType type) {
        writeOperation(type.domain(), type.range(), "->", 1, this.precedenceStack.lastElement());
    }

    @Override
    public void visit(Schema type) {
        String tcString = type.generateContext().asLean();

        out.write(tcString);

        out.print(tcString.isEmpty() ? ": " : " : ");

        this.precedenceStack.push(0);
        type.type().accept(this);
        this.precedenceStack.pop();

        // TODO
        if (type.conditions().size() > 0) {
            out.print(" where ");
            String sep = "";
            for (TypePredicate cond : type.conditions()) {
                out.print(sep);
                sep = " and ";
                cond.accept(this);
            }
        }
    }

    @Override
    public void visit(IndexList type) {

        // This must be an parameric "Index" type, otherwise it would be handled
        // by the matrix type.

        // out.print("Index(");
        if (type.indexSets().size() == 0) {
            // out.print("Fin One");
            out.print("Fin 1");
        }

        String sep = "";
        for (TypeIdentifier id : type.indexSets()) {
            out.print(sep);
            out.print("Fin ");
            out.print(id.name());
            sep = " % ";
        }
        // out.print(")");
    }

    @Override
    public void visit(IndexType type) {

        // // This must be an parameric "Index" type, otherwise it would be handled
        // // by the matrix type.

        // Update. This seems to no longer be used outside a matrix type

        // out.print("Index(");
        // out.write("Fin ");
        type.indexSet().accept(this);
        // out.print(")");
    }

    static String prettyDimensionUnitPair(IndexType dimension) {
        if (dimension.isVar()) {
            return dimension.getVar().pretty();
        } else {
            final IndexType dimType = (IndexType) dimension;

            String node = "1";

            for (int i = 0; i < dimType.width(); i++) {

                String idx = dimType.nthIndexSet(i).name();

                if (i == 0) {
                    node = idx;
                } else {
                    node = node + " % " + idx;
                }
            }

            return node;
        }

    }

    @Override
    public void visit(MatrixType type) {

        String left = prettyDimensionUnitPair(type.rowDimension());
        String right = prettyDimensionUnitPair(type.columnDimension());

        if (left.equals("1") && right.equals("1")) {
            if (false && this.target.equals(Target.LEANEST)) {
                out.print("ℝ");
            } else {
                out.print("Mat 1 1");
            }
        } else {
            out.format("Mat %s %s", left, right);
        }
    }

    static public void writeTupleArguments(Printer out, Target target, List<TypeObject> args) {
        var visitor = new LeanPrinter(out, target);
        Integer operatorPrecedence = 2;

        visitor.precedenceStack.push(operatorPrecedence);

        boolean first = true;
        for (var typ : args) {
            if (first) {
                first = false;
            } else {
                out.write(" × ");
            }
            typ.accept(visitor);
        }
        visitor.precedenceStack.pop();
    }

    @Override
    public void visit(ParametricType type) {
        if (type.op().name().equals("Tuple")) {
            if (type.args().isEmpty()) {
                out.write("Unit");
            } else {
                Integer operatorPrecedence = 2;
                boolean needsParenthesis = this.precedenceStack.lastElement() >= operatorPrecedence;

                if (needsParenthesis) {
                    out.write("(");
                }

                writeTupleArguments(out, target, type.args());

                if (needsParenthesis) {
                    out.write(")");
                }
            }
        } else if (type.op().name().equals("Void")) {
            out.write("Id Unit");
        } else if (type.op().name().equals("Boole")) {
            out.write("Bool");
        } else {
            if (type.op().name().equals("Set")) {
                out.write("Finset");
            } else {
                type.op().accept(this);
            }

            if (!type.args().isEmpty()) {
                out.write(" (");
                this.precedenceStack.push(0);
                out.writeCommaSeparated(type.args(), arg -> arg.accept(this));
                this.precedenceStack.pop();
                out.write(")");
            }
        }
    }

    @Override
    public void visit(IndexSetVar type) {
        out.write("Fin ");
        out.write(type.name());
    }

    @Override
    public void visit(ScalarUnitVar type) {
        out.write(type.name());
    }

    @Override
    public void visit(TypeVar type) {
        out.write(type.name());
    }

    @Override
    public void visit(VectorUnitVar type) {
        out.write(type.name());
    }

    @Override
    public void visit(OperatorConst type) {
        out.print(type.name());
    }

    @Override
    public void visit(OperatorVar type) {
        out.write(type.name());
    }

    // UNITTODO Not used. Replace pretty printing in UoM with this?
    static public class UnitPrinter implements Unit.Fold<MatrixBase, String> {

        @Override
        public String map(MatrixBase base) {
            return base.pretty();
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

    @Override
    public void visit(TypePredicate type) {
        out.print(type.id());
        out.print("(");
        String sep = "";
        for (TypeObject id : type.arguments()) {
            out.print(sep);
            this.precedenceStack.push(0);
            id.accept(this);
            this.precedenceStack.pop();
            sep = ", ";
        }
        out.print(")");
    }

    @Override
    public void visit(Quant quant) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'visit'");
    }

}
