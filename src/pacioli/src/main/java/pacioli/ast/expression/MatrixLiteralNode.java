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

package pacioli.ast.expression;

import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import com.github.pgriffel.mvm_api.values.matrix.MatrixDimension;
import pacioli.Pacioli;
import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.compiler.Printable;
import pacioli.types.ast.TypeNode;
import pacioli.types.type.TypeObject;
import pacioli.types.type.matrix.MatrixType;

public final class MatrixLiteralNode extends AbstractNode implements ExpressionNode {

    public final TypeNode typeNode;

    // Replace by two lists?
    public final List<ValueDecl> pairs;

    // Set during resolve. Needed to determine indices during code generation.
    // TODO: replace by nr rows and columns from type.
    public MatrixDimension rowDim;
    public MatrixDimension columnDim;

    // TODO: Obsolete? Move to parser if necessary.
    public static class ValueDecl implements Printable {
        public List<IdentifierNode> key;
        public String value;

        public ValueDecl(List<IdentifierNode> key, String value) {
            this.key = key;
            this.value = value;
        }

        public List<String> keys() {
            List<String> keys = new ArrayList<String>();
            for (IdentifierNode id : key) {
                keys.add(id.name());
            }
            return keys;
        }

        @Override
        public void printPretty(PrintWriter out) {
            out.printf("%s -> %s", String.join(", ", keys()), value);
        }
    }

    /**
     * Combines a ValueDecl with the matrix position of the value. Only
     * applicable to closed types. For types whose size is not known at
     * compile time this needs to be done at runtime.
     *
     */
    public static class PositionedValueDecl {
        public Integer row;
        public Integer column;
        public ValueDecl valueDecl;

        public PositionedValueDecl(Integer row, Integer column, ValueDecl decl) {
            this.row = row;
            this.column = column;
            this.valueDecl = decl;
        }
    }

    public MatrixLiteralNode(Location location, TypeNode typeNode, List<ValueDecl> pairs) {
        this(location, typeNode, pairs, null, null);
    }

    public MatrixLiteralNode(
            Location location,
            TypeNode typeNode,
            List<ValueDecl> pairs,
            MatrixDimension rowDim,
            MatrixDimension columnDim) {
        super(location);
        this.typeNode = typeNode;
        this.pairs = pairs;
        this.rowDim = rowDim;
        this.columnDim = columnDim;
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public <T> T accept(VisitorAlt<T> visitor) {
        return visitor.visit(this);
    }

    public MatrixLiteralNode transform(TypeNode typeNode) {
        return new MatrixLiteralNode(location(), typeNode, this.pairs, this.rowDim, this.columnDim);
    }

    public MatrixType evalType() throws PacioliException {
        TypeObject type = typeNode.evalType();
        if (type instanceof MatrixType) {
            return (MatrixType) type;
        } else {
            throw new PacioliException(typeNode.location(), "Expected a matrix type");
        }
    }

    public List<PositionedValueDecl> positionedValueDecls() {

        List<PositionedValueDecl> decls = new ArrayList<PositionedValueDecl>();

        // The matrix type's row and column dimension should have been set
        // during resolving
        assert (rowDim != null && columnDim != null);
        if (rowDim == null || columnDim == null) {
            throw new PacioliException(location(), "Not resolved");
        }

        // Write the elements. Table check stores all found indices to check for
        // doublures.
        Map<Integer, Set<Integer>> check = new HashMap<Integer, Set<Integer>>();
        int rowWidth = rowDim.width();
        int width = rowWidth + columnDim.width();
        boolean locationReported = false;
        for (ValueDecl pair : pairs) {

            // Determine the entry's position
            int rowPos = rowDim.ElementPos(pair.keys().subList(0, rowWidth));
            int columnPos = columnDim.ElementPos(pair.keys().subList(rowWidth, width));

            // Check if this entry was already found
            if (check.containsKey(rowPos)) {
                if (check.get(rowPos).contains(columnPos)) {
                    if (!locationReported) {
                        Pacioli.println("In %s", location().description());
                        locationReported = true;
                    }
                    Pacioli.println("Duplicate: %s %s", rowDim.ElementAt(rowPos), columnDim.ElementAt(columnPos));
                } else {
                    check.get(rowPos).add(columnPos);
                }
            } else {
                Set<Integer> set = new HashSet<Integer>();
                set.add(columnPos);
                check.put(rowPos, set);
            }

            // Store the entry
            decls.add(new PositionedValueDecl(rowPos, columnPos, pair));
        }

        // Return the ValueDecl entries
        return decls;
    }

}
