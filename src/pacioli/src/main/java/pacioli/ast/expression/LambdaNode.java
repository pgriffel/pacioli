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
import java.util.Optional;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.WithScope;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.symboltable.PacioliTable;

public class LambdaNode extends AbstractNode implements ExpressionNode, WithScope {

    public final List<String> arguments;
    public final ExpressionNode expression;
    public final boolean varArgs;

    private PacioliTable table;

    public LambdaNode(List<String> args, ExpressionNode body, Location location) {
        this(location, args, body, null, false);
    }

    public LambdaNode(List<String> args, ExpressionNode body, Location location, boolean varArgs) {
        this(location, args, body, null, varArgs);
    }

    public LambdaNode(Location location, List<String> args, ExpressionNode body, PacioliTable table) {
        this(location, args, body, table, false);
    }

    public LambdaNode(
            Location location,
            List<String> args,
            ExpressionNode body,
            PacioliTable table,
            boolean varArgs) {
        super(location);
        this.arguments = args;
        this.expression = body;
        this.table = table;
        this.varArgs = varArgs;
    }

    @Override
    public String toString() {
        return "LambdaNode [arguments=" + arguments + ", expression=" + expression + "]";
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public Optional<PacioliTable> getTable() {
        return Optional.ofNullable(this.table);
    }

    @Override
    public void setTable(PacioliTable table) {
        this.table = table;
    }

    public LambdaNode withBody(ExpressionNode body) {
        return new LambdaNode(this.location(), this.arguments, body, this.table, this.varArgs);
    }

    public LambdaNode withVarArgs(boolean varArgs) {
        return new LambdaNode(this.location(), this.arguments, this.expression, this.table, varArgs);
    }

    public LambdaNode withTable(PacioliTable table) {
        return new LambdaNode(this.location(), this.arguments, this.expression, table, this.varArgs);
    }
}
