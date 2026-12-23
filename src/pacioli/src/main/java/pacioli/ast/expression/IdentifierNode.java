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

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.symboltable.info.ValueInfo;

public final class IdentifierNode extends AbstractNode implements ExpressionNode {

    private static int counter = 0;

    public enum Kind {
        VALUE, TYPE, ABSENT
    };

    private final String name;
    private final Kind kind;

    // Set during resolving
    public ValueInfo info;

    public IdentifierNode(String name, Location location) {
        this(location, name, Kind.ABSENT, null);
    }

    public IdentifierNode(String name, Kind kind, Location location) {
        this(location, name, kind, null);
    }

    private IdentifierNode(Location location, String name, Kind kind, ValueInfo info) {
        super(location);
        this.name = name;
        this.kind = kind;
        this.info = info;
    }

    public Kind kind() {
        return this.kind;
    }

    public String name() {
        return name;
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public <T> T accept(VisitorAlt<T> visitor) {
        return visitor.visit(this);
    }

    public IdentifierNode collapseLocation() {
        return new IdentifierNode(this.location().collapse(), this.name, this.kind, this.info);
    }

    public IdentifierNode withKind(IdentifierNode id) {
        Kind kind = switch (id.name) {
            case "value" -> Kind.VALUE;
            case "type" -> Kind.TYPE;
            default ->
                throw new PacioliException(id.location(), "Invalid qualifier: %s. Please change to 'value' or 'type'",
                        id.name);
        };

        return new IdentifierNode(this.location(), this.name, kind, this.info);
    }

    // move all freshUnderscore code from parser etc. to desugar and use this
    // function or some variant. See tuplegenerator as example.
    public IdentifierNode freshIfUnderscore() {
        return this.name.equals("_") ? new IdentifierNode("_" + counter++, kind, this.location()) : this;
    }

    public IdentifierNode rename(String name) {
        if (this.info != null) {
            throw new PacioliException(this.location(), "Cannot rename %s, it has an info", this.name);
        }
        return new IdentifierNode(name, this.kind, this.location());
    }

    public Boolean hasInfo() {
        return this.info != null;
    }

    public ValueInfo info() {
        if (this.info != null) {
            return this.info;
        } else {
            throw new RuntimeException(
                    new PacioliException(location(), "Cannot get info, identifier '%s' has not been resolved.",
                            name));
        }
    }

    public void setInfo(ValueInfo info) {
        this.info = info;
    }

    public Boolean isGlobal() {
        if (info != null) {
            return info.isGlobal();
        } else {
            throw new RuntimeException(
                    new PacioliException(location(), "Cannot get info, identifier '%s' has not been resolved.",
                            name));
        }
    }

    public Kind determineKind(boolean valueExists, boolean typeExists) {

        String name = this.name();
        Location location = this.location();

        switch (this.kind()) {
            case VALUE: {
                if (valueExists) {
                    return Kind.VALUE;
                } else {
                    throw new PacioliException(location,
                            "Identifier unknown. Name '%s' does not refer to a value.",
                            name, name);
                }
            }
            case TYPE: {
                if (typeExists) {
                    return Kind.TYPE;
                } else {
                    throw new PacioliException(location,
                            "Identifier unknown. Name '%s' does not refer to a type.",
                            name, name);
                }
            }
            default: {
                if (valueExists && typeExists) {
                    throw new PacioliException(location,
                            "Ambiguous identifier. Please change to \n\n  value %s \n\nor to \n\n  type %s",
                            name, name);
                }

                if (valueExists) {
                    return IdentifierNode.Kind.VALUE;
                }

                if (typeExists) {
                    return IdentifierNode.Kind.TYPE;
                }

                throw new PacioliException(location,
                        "Identifier unknown. Name '%s' does not refer to a value or a type.",
                        name, name);
            }
        }
    }
}
