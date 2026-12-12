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

import java.util.List;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.WithScope;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.symboltable.PacioliTable;
import pacioli.types.type.TypeObject;

/**
 * A ForNode represents a statement of the form
 * 
 * "for" var "in" kind items "do" seq "end"
 * 
 * where kind is "list", "set" or "array".
 * 
 * For Lean and JavaScript a ForNode is translated to a corresponding
 * construction. The MVM has special instructions "_for", "for_set" and
 * "_for_array" to implement the loop. These are not known Pacioli primitives.
 * A ForNode is not lowered (for that reason).
 */
public class ForNode extends AbstractNode implements ExpressionNode, WithScope {

    public enum Kind {
        LIST, SET, ARRAY
    }

    public final IdentifierNode var;
    public final Kind kind;
    public final ExpressionNode items;
    public final SequenceNode body;

    // Set during resolving
    private PacioliTable table;

    public ForNode(Location location, Kind kind, IdentifierNode var, ExpressionNode items, SequenceNode body) {
        this(location, kind, var, items, body, null);
    }

    public ForNode(
            Location location,
            Kind kind,
            IdentifierNode var,
            ExpressionNode items,
            SequenceNode body,
            PacioliTable table) {
        super(location);
        this.kind = kind;
        this.var = var;
        this.items = items;
        this.body = body;
        this.table = table;
    }

    @Override
    public boolean isResolved() {
        return this.table != null;
    }

    @Override
    public void setTable(PacioliTable table) {
        this.table = table;
    }

    @Override
    public PacioliTable getTable() {
        if (this.table == null) {
            throw new PacioliException(this.location(), "ForNode is not resolved");
        }

        return table;
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public void storeType(String name, TypeObject type) {
        this.getTable().values().lookup(name).setinferredType(type);
    }

    @Override
    public TypeObject lookupType(String name) {
        return this.getTable().values().lookup(name).localType();
    }

    public ForNode transform(IdentifierNode var, ExpressionNode items, SequenceNode body) {
        return new ForNode(this.location(), this.kind, var, items, body, this.table);
    }

    public ExpressionNode bodyAsLambda() {
        return new LambdaNode(this.location(), List.of(this.var.name()), body, this.table.values());
    }
}
