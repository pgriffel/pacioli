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

import java.util.Optional;
import pacioli.ast.AbstractNode;
import pacioli.ast.Node;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IdentifierNode.Kind;
import pacioli.ast.expression.StringNode;
import pacioli.compiler.Location;
import pacioli.documentation.DocBuilder;

public class Documentation extends AbstractNode implements Definition {

    public final IdentifierNode id;
    public final StringNode body;

    public Documentation(Location location, IdentifierNode id, StringNode body) {
        super(location);
        this.id = id;
        this.body = body;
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

    public Documentation transform(ExpressionNode body) {
        if (body instanceof StringNode node) {
            return new Documentation(location(), id, node);

        } else {
            throw new RuntimeException("StringNode exptected in documentation transform");
        }
    }

    public Kind kind() {
        return this.id.kind();
    }

    public String rawText() {
        return stripLeftMargin(this.body.valueString());
    }

    public String asMarkdown() {
        return DocBuilder.fromDocText(this.rawText()).markdown();
    }

    public String asHtml() {
        return DocBuilder.fromDocText(this.rawText()).html();
    }

    private static String stripLeftMargin(String doc) {
        return doc.replaceAll("\\r?\\n[ ][ ][ ][ ]", String.format("\n"));
    }
}
