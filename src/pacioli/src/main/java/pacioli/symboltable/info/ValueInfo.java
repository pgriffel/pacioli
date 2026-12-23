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

import java.util.List;
import java.util.Optional;

import pacioli.Pacioli;
import pacioli.ast.definition.Declaration;
import pacioli.ast.definition.InstanceDefinition;
import pacioli.ast.definition.UnitDefinition;
import pacioli.ast.definition.ValueDefinition;
import pacioli.ast.expression.LambdaNode;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.Transpiler;
import pacioli.types.ast.TypeNode;
import pacioli.types.type.FunctionType;
import pacioli.types.type.Schema;
import pacioli.types.type.TypeObject;

public class ValueInfo extends AbstractInfo {

    private final boolean isMonomorphic;
    private final boolean isRef;
    private ValueDefinition definition;
    private Declaration typeDeclaration;
    private final ClassInfo typeClass;
    private final List<String> primitiveArgs;

    // Set during type inference
    private TypeObject inferredType;

    private ValueInfo(
            GeneralInfo info,
            boolean isMonomorphic,
            boolean isRef,
            ValueDefinition definition,
            ClassInfo typeClass,
            Declaration declaredType,
            List<String> primitiveArgs) {
        super(info);
        this.isMonomorphic = isMonomorphic;
        this.isRef = isRef;
        this.definition = definition;
        this.typeClass = typeClass;
        this.typeDeclaration = declaredType;
        this.primitiveArgs = primitiveArgs;
    }

    @Override
    public void accept(Transpiler visitor) {
        visitor.visit(this);
    }

    @Override
    public String globalName() {
        return String.format("%s_%s", generalInfo().module(), name());
    }

    public static String global(String module, String name) {
        return String.format("%s_%s", module, name);
    }

    @Override
    public Optional<ValueDefinition> definition() {
        return Optional.ofNullable(this.definition);
    }

    public boolean isMonomorphic() {
        return this.isMonomorphic;
    }

    public Optional<ClassInfo> typeClass() {
        return Optional.ofNullable(this.typeClass);
    }

    public boolean isRef() {
        return isRef;
    }

    public Optional<List<String>> arguments() {
        if (this.isFunction()) {
            if (this.definition().isPresent()) {
                var def = this.definition().get();
                if (def.body instanceof LambdaNode lambda) {
                    return Optional.of(lambda.arguments);
                }
            }
        }
        return Optional.ofNullable(this.primitiveArgs);
    }

    /**
     * Does the info have a declared type? Type declarations are optional. If a
     * declaration exists, this is true. Does not depend on type inference.
     * 
     * Short for declaration().isPresent() or for declaredType().isPresent()
     */
    public boolean hasDeclaredType() {
        return this.typeDeclaration != null;
    }

    /**
     * A type Declaration, if it exists. Type declarations are optional.
     * Does not depend on type inference.
     */
    public Optional<Declaration> declaration() {
        return Optional.ofNullable(this.typeDeclaration);
    }

    /**
     * The declared type, if it exists. Type declarations are optional. Does not
     * depend on type inference.
     */
    public Optional<TypeObject> declaredType() {
        return this.declaration().map(decl -> decl.typeNode.evalType());
    }

    /**
     * Does the info have an inferred type? Is false if type inference has not been
     * done. Otherwise there should always be an inferred type.
     */
    public boolean hasInferredType() {
        return this.inferredType != null;
    }

    /**
     * The type inferred by type inference. Throws an error if type inference has
     * not been done.
     */
    public TypeObject inferredType() {
        if (this.inferredType == null) {
            new PacioliException(this.location(), "no inferred type for %s", this.name());
        }

        return inferredType;
    }

    /**
     * The declared type if available, otherwise the inferred type. Throws an error
     * if type inference has not been done.
     */
    public TypeObject effectiveType() {
        if (inferredType == null) {
            new PacioliException(location(), "no inferred type for %s", name());
        }

        if (typeDeclaration != null) {
            return typeDeclaration.typeNode.evalType();
        } else {
            return inferredType;
        }
    }

    public Boolean isFunction() {
        TypeObject type = effectiveType();

        if (type instanceof Schema schema) {
            return schema.type() instanceof FunctionType;
        } else {
            return type instanceof FunctionType;
        }
    }

    public void setinferredType(TypeObject type) {
        assert (this.inferredType == null);
        this.inferredType = type;
    }

    public void replaceInferredType(TypeObject type) {
        this.inferredType = type;
    }

    public boolean isUserDefined() {
        return this.definition != null ? this.definition.isUserDefined : false;
    }

    public boolean isOverloaded() {
        return this.typeClass != null;
    }

    @Override
    public ValueInfo resolve(PacioliTable environment) {
        return new ValueInfo(
                this.generalInfo(),
                this.isMonomorphic,
                this.isRef,
                this.definition == null ? null : (ValueDefinition) this.definition.resolveAlt(environment),
                this.typeClass,
                this.typeDeclaration,
                this.primitiveArgs);
    }

    public void resolve2(PacioliTable environment) {
        if (this.definition != null) {
            this.definition = (ValueDefinition) this.definition.resolveAlt(environment);
        }

        if (this.typeDeclaration != null) {
            this.typeDeclaration = (Declaration) this.typeDeclaration.resolveAlt(environment);
        }

        // This would be needed for hover info etc. How is resolving the doc identifier
        // done? It can be a value or a type!
        // this.generalInfo().documentation().ifPresent(doc -> {
        // doc.resolve(env);
        // });
    }

    public static class Builder extends GeneralBuilder<Builder, ValueInfo> {

        public Boolean isMonomorphic;
        public boolean isRef = false;
        public ValueDefinition definition;
        public Declaration declaredType;
        public ClassInfo typeClass;
        public List<String> primitiveArgs;

        @Override
        protected Builder self() {
            return this;
        }

        public Builder isMonomorphic(Boolean isMonomorphic) {
            this.isMonomorphic = isMonomorphic;
            return this;
        }

        public Builder definition(ValueDefinition definition) {
            this.definition = definition;
            return this;
        }

        public Builder declaredType(Declaration declaredType) {
            this.declaredType = declaredType;
            return this;
        }

        public Builder isRef(boolean isRef) {
            this.isRef = isRef;
            return this;
        }

        public Builder typeClass(ClassInfo typeClass) {
            this.typeClass = typeClass;
            return this;
        }

        public Builder primitiveArgs(List<String> primitiveArgs) {
            this.primitiveArgs = primitiveArgs;
            return this;
        }

        @Override
        public Optional<Location> definitionLocation() {
            return Optional.ofNullable(this.definition).map(def -> def.location());
        }

        public ValueInfo build() {
            if (isMonomorphic == null) {
                throw new RuntimeException("Field missing");
            }
            return new ValueInfo(
                    this.buildGeneralInfo(),
                    this.isMonomorphic,
                    this.isRef,
                    this.definition,
                    this.typeClass,
                    this.declaredType,
                    this.primitiveArgs);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
