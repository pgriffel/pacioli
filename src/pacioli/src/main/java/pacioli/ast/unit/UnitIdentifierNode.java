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

package pacioli.ast.unit;

import java.util.Optional;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliBug;
import pacioli.symboltable.info.UnitInfo;
import pacioli.types.ast.TypeIdentifierNode;

public class UnitIdentifierNode extends AbstractNode implements UnitNode {

    public final TypeIdentifierNode name;
    public final String prefix;

    public final UnitInfo info;

    public UnitIdentifierNode(Location location, TypeIdentifierNode name) {
        this(location, null, name, null);
    }

    public UnitIdentifierNode(Location location, String prefix, TypeIdentifierNode name) {
        this(location, prefix, name, null);
    }

    public UnitIdentifierNode(Location location, String prefix, TypeIdentifierNode name, UnitInfo info) {
        super(location);
        this.prefix = prefix;
        this.name = name;
        this.info = info;
    }

    public UnitIdentifierNode transform(TypeIdentifierNode name) {
        return new UnitIdentifierNode(this.location(), this.prefix, name, this.info);
    }

    public String name() {
        return name.name();
    }

    public Optional<String> prefix() {
        return Optional.ofNullable(prefix);
    }

    public Boolean hasInfo() {
        return this.info != null;
    }

    public UnitInfo info() {
        if (this.info != null) {
            return this.info;
        } else {
            throw new PacioliBug(location(), "Cannot get info, result info has not been set.");
        }
    }

    public UnitIdentifierNode withInfo(UnitInfo info) {
        return new UnitIdentifierNode(location(), prefix, name, info);
    }

    public <T> T accept(Visitor<T> visitor) {
        return visitor.visit(this);
    }
}
