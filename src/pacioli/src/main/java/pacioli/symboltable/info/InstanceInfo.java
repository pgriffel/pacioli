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

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import pacioli.ast.definition.IndexSetDefinition;
import pacioli.ast.definition.InstanceDefinition;
import pacioli.ast.definition.ValueDefinition;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.Transpiler;
import pacioli.types.ast.QuantNode;
import pacioli.types.ast.TypePredicateNode;

/**
 * Part of ClassInfo.
 */
public final class InstanceInfo extends AbstractInfo {

    private InstanceDefinition definition;

    public InstanceInfo(
            InstanceDefinition definition,
            String uniqueSuffix) {
        // super(new GeneralInfo(definition.name() + uniqueSuffix, true, true,
        // definition.location()));
        // this.definition = definition;
        this(new GeneralInfo(definition.name() + uniqueSuffix, true, true, definition.location()), definition);
    }

    public InstanceInfo(GeneralInfo generalInfo, InstanceDefinition definition) {
        super(generalInfo);
        this.definition = definition;
    }

    @Override
    public void accept(Transpiler visitor) {
        throw new UnsupportedOperationException("ToDO?");
        // visitor.visit(this);
    }

    @Override
    public String globalName() {
        return String.format("%s_%s", generalInfo().module(), name());
    }

    @Override
    public Optional<InstanceDefinition> definition() {
        return Optional.of(definition);
    }

    public InstanceInfo resolve(PacioliTable environment) {
        return new InstanceInfo(this.generalInfo(), (InstanceDefinition) this.definition.resolveAlt(environment));
    }

    public void resolve2(PacioliTable environment) {
        this.definition = (InstanceDefinition) this.definition.resolveAlt(environment);
    }

    public ValueInfo generateDefinition(String classConstructor) {

        return ValueInfo.builder()
                .name(this.globalName())
                .isGlobal(true)
                .isMonomorphic(false)
                .location(this.location())
                .isPublic(false)
                .definition(
                        new ValueDefinition(
                                this.location(),
                                new IdentifierNode(this.globalName(), this.location()),
                                this.instanceConstruction(classConstructor),
                                false))
                .build();
    }

    private LambdaNode instanceConstruction(String classConstructor) {

        // Create a declaration and definition. Both are a tuple with an element for
        // each overloaded function instance
        List<ExpressionNode> bodies = new ArrayList<>();
        for (String name : this.definition.memberNames()) {
            bodies.add(this.definition().get().memberBody(name));
        }

        // Create tuple
        ApplicationNode tuple = new ApplicationNode(
                new IdentifierNode(classConstructor, this.location()),
                bodies,
                this.location());
        List<String> arg = new ArrayList<>();
        for (QuantNode yo : this.definition().get().quantNodes) {
            for (TypePredicateNode condition : yo.conditions) {
                arg.add(condition.name());
            }
        }

        return new LambdaNode(arg, tuple, this.location());
    }
}
