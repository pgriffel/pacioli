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

package pacioli.ast;

import java.util.Optional;

import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.SymbolTable;
import pacioli.symboltable.info.ValueInfo;
import pacioli.types.type.TypeObject;

/**
 * For nodes that introduce variables, like LambdaNode and ForNode. During
 * resolving these nodes get a PacioliTable.
 */
public interface WithScope {

    /**
     * Sets a table.
     */
    void setTable(PacioliTable table);

    /**
     * Gets a table if it was set earlier.
     */
    Optional<PacioliTable> getTable();

    /**
     * True iff a table is set. See setTable.
     */
    default boolean isResolved() {
        return this.getTable().isPresent();
    }

    /**
     * Gets a table. Throws an error if no table was set earlier.
     */
    default PacioliTable pacioliTable() {
        return this.getTable().orElseThrow(() -> new RuntimeException("Node is not resolved"));
    }

    /**
     * Gets a symbol table for values. Throws an error if no table was set earlier.
     * 
     * Short for pacioliTable().values()
     */
    default SymbolTable<ValueInfo> valueTable() {
        return this.pacioliTable().values();
    }

    /**
     * Looks up a type. Throws an error if no table was set earlier or no type was
     * found for the name.
     */
    default TypeObject getType(String name) {
        return this.valueTable().lookup(name).localType();
    }

    /**
     * Stores a type for the given name.
     */
    default void storeType(String name, TypeObject type) {
        this.valueTable().lookup(name).setinferredType(type);
    }

    /**
     * Looks up a type. Throws an error if no table was set before. Returns empty
     * when no type was stored earlier.
     */
    default Optional<TypeObject> lookupType(String name) {
        return this.valueTable().lookup(name).inferredType();
    }
}
