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

import java.util.Optional;

import pacioli.ast.definition.InstanceDefinition;
import pacioli.ast.definition.TypeDefinition;
import pacioli.ast.definition.UnitDefinition;
import pacioli.compiler.Location;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.Transpiler;

public final class ScalarBaseInfo extends UnitInfo {

    private final String symbol;
    private UnitDefinition definition;

    public ScalarBaseInfo(String name, boolean isGlobal, boolean isPublic, Location location, String symbol) {
        super(new GeneralInfo(name, isGlobal, isPublic, location));
        this.symbol = symbol;
        this.definition = null;
    }

    public ScalarBaseInfo(GeneralInfo info, String symbol, UnitDefinition definition) {
        super(info);
        this.symbol = symbol;
        this.definition = definition;
    }

    @Override
    public void accept(Transpiler visitor) {
        visitor.visit(this);
    }

    @Override
    public String globalName() {
        return String.format("sbase_%s", name());
    }

    @Override
    public Optional<UnitDefinition> definition() {
        return Optional.ofNullable(definition);
    }

    public Boolean isAlias() {
        return false;
    }

    public String symbol() {
        return this.symbol;
    }

    @Override
    public ScalarBaseInfo resolve(PacioliTable environment) {
        return new ScalarBaseInfo(
                this.generalInfo(),
                this.symbol,
                this.definition == null ? null : (UnitDefinition) this.definition.resolveAlt(environment));
    }

    public void resolve2(PacioliTable environment) {
        this.definition = (UnitDefinition) this.definition.resolveAlt(environment);
    }

    public static class Builder extends GeneralBuilder<Builder, ScalarBaseInfo> {

        private UnitDefinition definition;
        public String symbol;

        @Override
        protected Builder self() {
            return this;
        }

        public Builder definition(UnitDefinition definition) {
            this.definition = definition;
            return this;
        }

        public Builder symbol(String symbol) {
            this.symbol = symbol;
            return this;
        }

        @Override
        public Optional<Location> definitionLocation() {
            return Optional.ofNullable(this.definition).map(def -> def.location());
        }

        @Override
        public ScalarBaseInfo build() {
            return new ScalarBaseInfo(this.buildGeneralInfo(), this.symbol, this.definition);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
