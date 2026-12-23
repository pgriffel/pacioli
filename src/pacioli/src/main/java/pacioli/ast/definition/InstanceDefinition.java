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

package pacioli.ast.definition;

import java.util.ArrayList;
import java.util.List;

import pacioli.ast.AbstractNode;
import pacioli.ast.Visitor;
import pacioli.ast.VisitorAlt;
import pacioli.ast.expression.ExpressionNode;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.types.ast.QuantNode;
import pacioli.types.ast.TypePredicateNode;

/**
 * AST node for a class instance definition.
 * 
 * The InstanceDefinition is not a Pacioli definition because it does not
 * end up in the symbol table. The name would clash with the class name.
 * Instead the instances are part of the class (and visited via the class).
 */
public class InstanceDefinition extends AbstractNode implements Definition {

    /**
     * The type of the type instance
     */
    public final TypePredicateNode predicate;

    /**
     * The quantified variables of the type instance. Possibly contain conditions.
     */
    public final List<QuantNode> quantNodes;

    /**
     * The overloaded function implementations
     */
    public final List<ValueEquation> members;

    public InstanceDefinition(
            Location location,
            TypePredicateNode type,
            List<QuantNode> quantNodes,
            List<ValueEquation> members) {
        super(location);
        this.predicate = type;
        this.quantNodes = quantNodes;
        this.members = members;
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
    public String name() {
        return predicate.id.name();
    }

    public List<String> memberNames() {
        List<String> names = new ArrayList<>();
        for (ValueEquation assertion : members) {
            names.add(assertion.id.name());
        }
        return names;
    }

    public ExpressionNode memberBody(String name) {
        for (ValueEquation assertion : members) {
            if (assertion.id.name().equals(name)) {
                return assertion.body;
            }
        }
        throw new PacioliException(location(), String.format("Instance member %s not found", name));
    }
}
