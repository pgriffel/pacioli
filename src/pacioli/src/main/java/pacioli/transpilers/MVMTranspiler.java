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

package pacioli.transpilers;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import pacioli.Pacioli;
import pacioli.ast.Node;
import pacioli.ast.definition.IndexSetDefinition;
import pacioli.ast.definition.UnitDefinition;
import pacioli.ast.definition.UnitVectorDefinition.UnitDecl;
import pacioli.ast.visitors.MVMGenerator;
import pacioli.compiler.CompilationSettings;
import pacioli.compiler.Printer;
import pacioli.ast.definition.ValueDefinition;
import pacioli.symboltable.Transpiler;
import pacioli.symboltable.info.AliasInfo;
import pacioli.symboltable.info.ClassInfo;
import pacioli.symboltable.info.IndexSetInfo;
import pacioli.symboltable.info.ParametricInfo;
import pacioli.symboltable.info.ScalarBaseInfo;
import pacioli.symboltable.info.TypeVarInfo;
import pacioli.symboltable.info.ValueInfo;
import pacioli.symboltable.info.VectorBaseInfo;
import pacioli.types.type.matrix.ScalarBase;
import uom.DimensionedNumber;

public class MVMTranspiler implements Transpiler {

    CompilationSettings settings;
    Printer out;
    MVMGenerator generator;

    public MVMTranspiler(Printer printWriter, CompilationSettings settings, MVMGenerator generator) {
        this.out = printWriter;
        this.settings = settings;
        this.generator = generator;
    }

    @Override
    public void visit(ValueInfo info) {

        // Infos without definition are filtered by the caller
        assert (info.definition().isPresent());

        if (Pacioli.Options.showGeneratingCode) {
            Pacioli.log("Compiling value %s", info.globalName());
        }

        out.format("store \"%s\" ", info.globalName());
        out.newlineUp();
        ValueDefinition def = info.definition().get();
        def.body.lower().accept(this.generator);
        out.print(";");
        out.newlineDown();
        out.newline();
    }

    @Override
    public void visit(IndexSetInfo info) {

        if (Pacioli.Options.showGeneratingCode) {
            Pacioli.log("Compiling index set %s", info.globalName());
        }

        assert (info.definition().isPresent());

        IndexSetDefinition definition = info.definition().get();

        if (definition.isDynamic()) {
            out.format("indexset \"%s\" \"%s\" ", info.globalName(), info.definition().get().name());
            info.definition().get().body().lower().accept(this.generator);
            out.format(";\n");
        } else {
            List<String> quotedItems = new ArrayList<String>();
            for (String item : definition.items()) {
                quotedItems.add(String.format("\"%s\"", item));
            }
            out.format("indexset \"%s\" \"%s\" list(%s);\n", info.globalName(), info.definition().get().name(),
                    String.join(",", quotedItems));
        }

    }

    @Override
    public void visit(ParametricInfo info) {
        if (Pacioli.Options.showGeneratingCode) {
            Pacioli.log("Compiling type %s", info.globalName());
        }
    }

    @Override
    public void visit(ScalarBaseInfo info) {

        Optional<UnitDefinition> definition = info.definition();

        if (Pacioli.Options.showGeneratingCode) {
            Pacioli.log("Compiling unit %s", info.globalName());
        }

        if (definition.isPresent()) {

            if (!definition.get().body.isPresent()) {
                out.format("baseunit \"%s\" \"%s\";\n", info.name(), MVMGenerator.escapeString(info.symbol()));
            } else {
                DimensionedNumber<ScalarBase> number = definition.get().body.get().evalUnit();
                number = number.reduce(ScalarBase::flat);
                out.format("unit \"%s\" \"%s\" %s %s;\n", info.name(), MVMGenerator.escapeString(info.symbol()),
                        number.factor(),
                        MVMGenerator.compileUnitToMVM(number.unit()));
            }
        } else {
            throw new RuntimeException("Definition missing in ScalarUnitInfo");
        }
    }

    @Override
    public void visit(VectorBaseInfo info) {

        if (Pacioli.Options.showGeneratingCode) {
            Pacioli.log("Compiling vector unit %s", info.globalName());
        }

        assert (info.definition().isPresent());

        IndexSetInfo setInfo = (IndexSetInfo) info.definition().get().indexSetNode.info();
        List<String> unitTexts = new ArrayList<String>();
        // for (Map.Entry<String, UnitNode> entry: items.entrySet()) {
        for (UnitDecl entry : info.items()) {
            DimensionedNumber<ScalarBase> number = entry.value.evalUnit();
            // todo: take number.factor() into account!?
            unitTexts.add("\"" + entry.key.name() + "\": " + MVMGenerator.compileUnitToMVM(number.unit()));
        }
        String globalName = setInfo.globalName();
        String name = info.name();
        String args = String.join(", ", unitTexts);
        out.print(String.format("unitvector \"%s\" \"%s\" list(%s);\n", globalName, name, args));
    }

    @Override
    public void visit(AliasInfo info) {
        throw new RuntimeException("Cannot compile an alias. It must have been substituted by now.");
    }

    @Override
    public void visit(TypeVarInfo info) {
        if (Pacioli.Options.showGeneratingCode) {
            Pacioli.log("Compiling type %s", info.globalName());
        }
    }

    @Override
    public void visit(ClassInfo classInfo) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'visit'");
    }

    @Override
    public void visit(Node node) {
        node.accept(this.generator);
    }

}
