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

package pacioli.types.ast;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliBug;
import pacioli.symboltable.info.TypeInfo;

public class TypeIdentifierNode extends AbstractNode implements TypeNode {

    @Override
    public String toString() {
        return "TypeIdentifierNode [name=" + name + ", kind=" + kind + "]";
    }

    // An identifier can be one of three kinds
    public enum Kind {
        TYPE {
            @Override
            public String pretty() {
                return "for_type";
            }
        },
        UNIT {
            @Override
            public String pretty() {
                return "for_unit";
            }
        },
        INDEX {
            @Override
            public String pretty() {
                return "for_index";
            }
        },
        OP {
            @Override
            public String pretty() {
                return "for_op";
            }
        };

        abstract public String pretty();
    }

    // From construction during parsing
    private final String name;
    private final Kind kind;

    // Set during resolving
    private final TypeInfo info;

    // Hack for syntax highlightihg. See DocumentState.tokenType.
    public boolean partOfKeyNode = false;

    public TypeIdentifierNode(Location location, String name) {
        this(location, name, null);
    }

    public TypeIdentifierNode(Location location, String name, TypeInfo info) {
        super(location);
        this.name = name;
        this.info = info;
        this.kind = null;
    }

    public TypeIdentifierNode withInfo(TypeInfo info) {
        return new TypeIdentifierNode(this.location(), this.name, info);
    }

    public TypeIdentifierNode collapseLocation() {
        return new TypeIdentifierNode(this.location().collapse(), this.name, this.info);
    }

    public String name() {
        return name;
    }

    public boolean isResolved() {
        return kind != null;
    }

    public Boolean hasInfo() {
        return this.info != null;
    }

    public TypeInfo info() {
        if (this.info != null) {
            return this.info;
        } else {
            throw new PacioliBug(location(), "Cannot get info, type identifier '%s' has not been resolved.", name);
        }
    }

    public <T> T accept(Visitor<T> visitor) {
        return visitor.visit(this);
    }
}
