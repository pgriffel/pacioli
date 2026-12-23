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

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.compiler.Location;

public final class IfStatementNode extends AbstractNode implements ExpressionNode {

    public record Case(ExpressionNode condition, SequenceNode body) {
    }

    private final Case mainCase;
    private final List<Case> otherCases;
    private final SequenceNode defaultCase; // can be null

    public IfStatementNode(Location location, Case mainCase, List<Case> cases, SequenceNode defaultCase) {
        super(location);
        this.mainCase = mainCase;
        this.otherCases = cases;
        this.defaultCase = defaultCase;
    }

    public IfStatementNode(Location location, Case mainCase, List<Case> cases) {
        super(location);
        this.mainCase = mainCase;
        this.otherCases = cases;
        this.defaultCase = null;
    }

    public Case getMainCase() {
        return mainCase;
    }

    public List<Case> getOtherCases() {
        return otherCases;
    }

    public Optional<SequenceNode> getDefault() {
        return Optional.ofNullable(defaultCase);
    }

    /**
     * The default if it exists, otherwise an empty sequence.
     */
    public SequenceNode getDefaultSequence() {
        return defaultCase == null
                ? new SequenceNode(this.location(), new ArrayList<>())
                : this.defaultCase;
    }

    @Override
    public void accept(Visitor visitor) {
        visitor.visit(this);
    }

    @Override
    public <T> T accept(VisitorAlt<T> visitor) {
        return visitor.visit(this);
    }

    /**
     * A new IfStatementNode with the given clause as main clause. The main clause
     * of this IfStatementNode becomes the first of the other clauses.
     * 
     * Used in the grammar.
     */
    public IfStatementNode pushCase(
            Location location,
            Case mainCase) {
        List<Case> otherCases = new ArrayList<>();

        otherCases.add(this.mainCase);

        for (Case otherClause : this.otherCases) {
            otherCases.add(otherClause);
        }

        return new IfStatementNode(location, mainCase, otherCases, this.defaultCase);
    }
}
