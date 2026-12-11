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

package pacioli.symboltable;

import pacioli.ast.Node;
import pacioli.symboltable.info.AliasInfo;
import pacioli.symboltable.info.ClassInfo;
import pacioli.symboltable.info.IndexSetInfo;
import pacioli.symboltable.info.ParametricInfo;
import pacioli.symboltable.info.ScalarBaseInfo;
import pacioli.symboltable.info.TypeVarInfo;
import pacioli.symboltable.info.ValueInfo;
import pacioli.symboltable.info.VectorBaseInfo;

/**
 * A transpiler is called to translate the definitions in a Pacioli table to
 * some target language.
 * 
 * Visits all infos and toplevels in a Pacioli table and generates code for
 * the definitions. Uses a CodeGenerator internally for the actual code
 * generating.
 */
public interface Transpiler {

    void visit(ValueInfo info);

    void visit(IndexSetInfo info);

    void visit(ParametricInfo info);

    void visit(ScalarBaseInfo info);

    void visit(VectorBaseInfo info);

    void visit(AliasInfo info);

    void visit(TypeVarInfo typeVarInfo);

    void visit(ClassInfo classInfo);

    /**
     * Generates code for an AST node. Dispatches to the code generator this visitor
     * uses internally.
     * 
     * @param node
     */
    void visit(Node node);
}
