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
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.ast.WithScope;
import pacioli.ast.expression.ForNode.Kind;
import pacioli.ast.visitors.TypeInferenceCommitVisitor;
import pacioli.compiler.Location;
import pacioli.parser.Parser;
import pacioli.symboltable.PacioliTable;
import pacioli.types.Substitution;
import pacioli.types.Typing;

/**
 * See ForNode
 */
public final class ForTupleNode extends AbstractNode implements ExpressionNode, WithScope {

    public final List<IdentifierNode> vars;
    public final ExpressionNode items;
    public final SequenceNode body;
    public final Kind kind;

    private PacioliTable table;

    public ForTupleNode(
            Location location,
            ForNode.Kind kind,
            List<IdentifierNode> vars,
            ExpressionNode items,
            SequenceNode body) {
        this(location, kind, vars, items, body, null);
    }

    public ForTupleNode(
            Location location,
            ForNode.Kind kind,
            List<IdentifierNode> vars,
            ExpressionNode items,
            SequenceNode body,
            PacioliTable table) {
        super(location);
        this.kind = kind;
        this.vars = vars;
        this.items = items;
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
    public void setTable(PacioliTable table) {
        this.table = table;
    }

    @Override
    public Optional<PacioliTable> getTable() {
        return Optional.of(this.table);
    }

    public ForTupleNode transform(List<IdentifierNode> vars, ExpressionNode items, SequenceNode body) {
        return new ForTupleNode(location(), this.kind, vars, items, body, this.table);
    }

    public ExpressionNode bodyAsLambda() {

        Location loc = this.location();

        ExpressionNode function = new LambdaNode(Parser.freshUnderscores(Parser.idNames(this.vars)), this.body, loc);

        String tupName = Parser.freshName("_f_tup");

        ExpressionNode tup = new IdentifierNode(tupName, loc.collapse());
        ExpressionNode apply = new IdentifierNode("apply", loc.collapse());
        ExpressionNode app = new ApplicationNode(apply, Arrays.asList(function, tup), loc.collapse());
        ExpressionNode body = new LambdaNode(List.of(tupName), app, loc);

        body = (ExpressionNode) body.resolve(this.table);
        Typing typing = body.inferTyping(table);
        Substitution inferenceSolution = typing.solveSubstitution(false);
        body.accept(new TypeInferenceCommitVisitor(inferenceSolution));

        return body;
    }
}
