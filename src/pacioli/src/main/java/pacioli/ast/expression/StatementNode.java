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

import java.util.Optional;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.WithScope;
import pacioli.compiler.Location;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.SymbolTable;
import pacioli.symboltable.info.ValueInfo;

public final class StatementNode extends AbstractNode implements ExpressionNode, WithScope {

    public final SequenceNode body;
    public final SymbolTable<ValueInfo> shadowed;

    // Filled during resolve
    private final PacioliTable table;
    private boolean voidResult;
    private final ValueInfo resultInfo; // Info for the result place

    public StatementNode(Location location, SequenceNode body) {
        this(location, body, false, new SymbolTable<ValueInfo>(), null, null);
    }

    public StatementNode(
            Location location,
            SequenceNode body,
            boolean isVoid,
            SymbolTable<ValueInfo> shadowed,
            ValueInfo resultInfo,
            PacioliTable table) {
        super(location);
        this.body = body;
        this.voidResult = isVoid;
        this.shadowed = shadowed;
        this.resultInfo = resultInfo;
        this.table = table;
    }

    public boolean isVoid() {
        return voidResult;
    }

    public StatementNode setVoid(boolean voidResult) {
        return new StatementNode(location(), body, voidResult, shadowed, resultInfo, table);
    }

    public ValueInfo getResultInfo() {
        return resultInfo;
    }

    public StatementNode withResultInfo(ValueInfo resultInfo) {
        return new StatementNode(location(), body, voidResult, shadowed, resultInfo, table);
    }

    @Override
    public <T> T accept(Visitor<T> visitor) {
        return visitor.visit(this);
    }

    @Override
    public StatementNode withTable(PacioliTable table) {
        return new StatementNode(location(), body, voidResult, shadowed, resultInfo, table);
    }

    @Override
    public Optional<PacioliTable> getTable() {
        return Optional.ofNullable(this.table);
    }

    public StatementNode transform(SequenceNode body) {
        return new StatementNode(this.location(), body, this.voidResult, this.shadowed, this.resultInfo, this.table);
    }
}
