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

package pacioli.symboltable.info;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import pacioli.ast.definition.InstanceDefinition;
import pacioli.ast.definition.UnitDefinition;
import pacioli.ast.definition.UnitVectorDefinition;
import pacioli.ast.definition.UnitVectorDefinition.UnitDecl;
import pacioli.compiler.Location;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.Transpiler;
import pacioli.types.type.matrix.ScalarBase;
import uom.DimensionedNumber;

public final class VectorBaseInfo extends UnitInfo {

    private UnitVectorDefinition definition;
    private List<UnitDecl> items;
    private final Map<String, UnitDecl> units;

    public VectorBaseInfo(String name, boolean isGlobal, boolean isPublic, Location location) {
        super(new GeneralInfo(name, isGlobal, isPublic, location));
        assert (name.contains("!"));
        this.definition = null;
        this.items = null;
        this.units = null;
    }

    public VectorBaseInfo(GeneralInfo info, UnitVectorDefinition definition, List<UnitDecl> items) {
        super(info);
        this.definition = definition;
        this.items = items;
        this.units = new HashMap<String, UnitDecl>();
        for (UnitDecl decl : items) {
            units.put(decl.key.name(), decl);
        }
    }

    public List<UnitDecl> items() {
        return items;
    }

    public DimensionedNumber<ScalarBase> lookupUnit(String name) {
        // todo: handle ignored factor!!!
        // DimensionedNumber<TypeBase> stored = units.get(name);
        // DimensionedNumber<TypeBase> stored = units.get(name).value.evalUnit();
        UnitDecl stored = units.get(name);
        return (stored == null) ? new DimensionedNumber<ScalarBase>() : stored.value.evalUnit();
    }

    @Override
    public void accept(Transpiler visitor) {
        visitor.visit(this);
    }

    @Override
    public String globalName() {
        return String.format("vbase_%s_%s", this.generalInfo().module(), name().replace("!", "_"));
    }

    @Override
    public Optional<UnitVectorDefinition> definition() {
        return Optional.ofNullable(definition);
    }

    @Override
    public VectorBaseInfo resolve(PacioliTable environment) {
        return new VectorBaseInfo(
                this.generalInfo(),
                this.definition == null ? null : (UnitVectorDefinition) this.definition.resolveAlt(environment),
                this.items);
    }

    public void resolve2(PacioliTable environment) {
        this.definition = (UnitVectorDefinition) this.definition.resolveAlt(environment);
        this.items = this.definition.items;
        for (UnitDecl decl : this.items) {
            this.units.put(decl.key.name(), decl);
        }
    }

    public static class Builder extends GeneralBuilder<Builder, VectorBaseInfo> {

        private UnitVectorDefinition definition;
        private List<UnitDecl> items;

        @Override
        protected Builder self() {
            return this;
        }

        public Builder definition(UnitVectorDefinition definition) {
            this.definition = definition;
            return this;
        }

        public Builder items(List<UnitDecl> items) {
            this.items = items;
            return this;
        }

        @Override
        public Optional<Location> definitionLocation() {
            return Optional.ofNullable(this.definition).map(def -> def.location());
        }

        @Override
        public VectorBaseInfo build() {
            return new VectorBaseInfo(this.buildGeneralInfo(), definition, items);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
