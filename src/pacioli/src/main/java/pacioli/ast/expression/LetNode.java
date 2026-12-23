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

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import pacioli.ast.AbstractNode;
import pacioli.ast.Node;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.ast.WithScope;
import pacioli.ast.visitors.DesugarVisitor;
import pacioli.compiler.Location;
import pacioli.symboltable.PacioliTable;

public final class LetNode extends AbstractNode implements ExpressionNode, WithScope {

    public final BindingNode binding;
    public final ExpressionNode body;

    public interface BindingNode extends Node {
    };

    private PacioliTable table;

    public LetNode(BindingNode binding, ExpressionNode body, Location location) {
        this(location, binding, body, null);
    }

    public LetNode(Location location, BindingNode binding, ExpressionNode body, PacioliTable table) {
        super(location);
        this.binding = binding;
        this.body = body;
        this.table = table;
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public <T> T accept(VisitorAlt<T> visitor) {
        return visitor.visit(this);
    }

    @Override
    public Optional<PacioliTable> getTable() {
        return Optional.ofNullable(this.table);
    }

    @Override
    public void setTable(PacioliTable table) {
        this.table = table;
    }

    public LetNode transform(BindingNode binding, ExpressionNode body) {
        LetNode node = new LetNode(binding, body, location());
        node.table = table;
        return node;
    }

    public ApplicationNode asApplication() {

        if (this.binding instanceof LetBindingNode bnd) {
            LambdaNode fun = new LambdaNode(body.location(), List.of(bnd.var), body, this.table);

            return new ApplicationNode(fun, List.of(bnd.value), location());
        } else if (this.binding instanceof LetTupleBindingNode tupleBinding) {
            // Create a lambda with the tuple names as arguments the let node's body as body
            List<String> vars = DesugarVisitor.freshUnderscores(DesugarVisitor.idNames(tupleBinding.vars));
            var fun = new LambdaNode(vars, this.body, tupleBinding.location());

            // Get a apply identifier. Resolve it if a table is available.
            var apply = new IdentifierNode("apply", tupleBinding.location().collapse());
            if (this.table != null) {
                apply = (IdentifierNode) apply.resolve(this.table);
            }

            // return an application of the created lambda to the binding's value
            return new ApplicationNode(apply, Arrays.asList(fun, tupleBinding.value), tupleBinding.location());
        } else {
            throw new RuntimeException("Let binding node is not desugared");
        }

    }
}
