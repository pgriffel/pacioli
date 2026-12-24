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

import pacioli.ast.Transformation;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.unit.UnitIdentifierNode;
import pacioli.types.ast.TypeApplicationNode;
import pacioli.types.ast.TypeIdentifierNode;
import pacioli.types.ast.TypeNode;

/**
 * Hides all identifiers in this node and its offspring by setting the location
 * to zero width (location collapse).
 * 
 * Introduced for the hover function of the LSP server. The generated code
 * from desugaring Pacioli records contains many copies of identifiers. These
 * all show up when hovering over identifiers in a record definition. To fix
 * this all these identifiers are hidden during desugaring.
 */
public class HideIdentifiersVisitor implements Transformation {

    @Override
    public TypeIdentifierNode visit(TypeIdentifierNode node) {
        return node.collapseLocation();
    }

    @Override
    public IdentifierNode visit(IdentifierNode node) {
        return node.collapseLocation();
    }

    @Override
    public UnitIdentifierNode visit(UnitIdentifierNode node) {
        if (node.name.accept(this) instanceof TypeIdentifierNode id) {
            var copy = new UnitIdentifierNode(node.location().collapse(), node.prefix, id);
            copy.info = node.info;
            return copy;
        } else {
            throw new RuntimeException("expected a TypeIdentifierNode");
        }
    }

    @Override
    public TypeApplicationNode visit(TypeApplicationNode node) {
        List<TypeNode> args = new ArrayList<TypeNode>();
        for (TypeNode arg : node.args) {
            args.add((TypeNode) arg.accept(this));
        }
        return node.transform((TypeIdentifierNode) node.op.hideIdentifiers(), args);
    }

}
