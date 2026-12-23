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

package pacioli.ast.definition;

import java.util.ArrayList;
import java.util.List;

import com.github.pgriffel.mvm_api.values.matrix.IndexSet;
import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.SetLiteralNode;
import pacioli.ast.expression.StringNode;
import pacioli.compiler.Location;
import pacioli.types.ast.TypeIdentifierNode;

public class IndexSetDefinition extends AbstractNode implements Definition {

    public final TypeIdentifierNode id;
    private final List<String> items;
    private final ExpressionNode body;

    public IndexSetDefinition(Location location, TypeIdentifierNode id, List<String> items) {
        super(location);
        this.id = id;
        this.items = items;
        this.body = null;
    }

    public IndexSetDefinition(Location location, TypeIdentifierNode id, ExpressionNode body) {
        super(location);
        this.id = id;
        boolean allLiteralString = false;
        List<String> items = new ArrayList<>();

        if (body instanceof SetLiteralNode setLiteral) {

            allLiteralString = true;

            for (ExpressionNode element : setLiteral.elements) {
                if (element instanceof StringNode stringNode) {
                    items.add(stringNode.valueString());
                } else if (element instanceof IdentifierNode idNode) {
                    items.add(idNode.name());
                } else {
                    allLiteralString = false;
                }
            }
        }

        if (allLiteralString) {
            this.items = items;
            this.body = null;
        } else {
            this.items = null;
            this.body = body;
        }
    }

    public List<String> items() {
        if (items == null) {
            throw new RuntimeException("Cannot access index set items, index set is dynamic.");
        }
        return items;
    }

    public ExpressionNode body() {
        if (body == null) {
            throw new RuntimeException("Cannot access index set body, index has a static body.");
        }
        return body;
    }

    public IndexSet indexSet() {
        return new IndexSet(name(), items());
    }

    @Override
    public String name() {
        return id.name();
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public <T> T accept(VisitorAlt<T> visitor) {
        return visitor.visit(this);
    }

    public boolean isDynamic() {
        return items == null;
    }

}
