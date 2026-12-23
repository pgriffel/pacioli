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

package pacioli.compiler;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

import org.apache.commons.io.file.Counters.PathCounters;

import pacioli.Pacioli;
import pacioli.ast.ExportNode;
import pacioli.ast.ProgramNode;
import pacioli.ast.definition.AliasDefinition;
import pacioli.ast.definition.ClassDefinition;
import pacioli.ast.definition.Declaration;
import pacioli.ast.definition.Definition;
import pacioli.ast.definition.Documentation;
import pacioli.ast.definition.IndexSetDefinition;
import pacioli.ast.definition.InstanceDefinition;
import pacioli.ast.definition.Toplevel;
import pacioli.ast.definition.TypeDefinition;
import pacioli.ast.definition.UnitDefinition;
import pacioli.ast.definition.UnitVectorDefinition;
import pacioli.ast.definition.ValueDefinition;
import pacioli.ast.definition.ValueEquation;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.IdentifierNode.Kind;
import pacioli.ast.visitors.TransformConversions;
import pacioli.ast.visitors.TypeInferenceCommitVisitor;
import pacioli.parser.Parser;
import pacioli.symboltable.PacioliTable;
import pacioli.symboltable.info.AliasInfo;
import pacioli.symboltable.info.ClassInfo;
import pacioli.symboltable.info.IndexSetInfo;
import pacioli.symboltable.info.InfoBuilder;
import pacioli.symboltable.info.InstanceInfo;
import pacioli.symboltable.info.ParametricInfo;
import pacioli.symboltable.info.ScalarBaseInfo;
import pacioli.symboltable.info.Info;
import pacioli.symboltable.info.TypeInfo;
import pacioli.symboltable.info.UnitInfo;
import pacioli.symboltable.info.ValueInfo;
import pacioli.symboltable.info.VectorBaseInfo;
import pacioli.types.Substitution;
import pacioli.types.Typing;
import pacioli.types.ast.QuantNode;
import pacioli.types.ast.SchemaNode;
import pacioli.types.ast.TypeNode;
import pacioli.types.type.Schema;
import pacioli.types.type.TypeObject;

/**
 * A Program corresponds to a Pacioli file.
 * 
 * A Program contains the AST for the Pacioli code in a file. It can be
 * constructed by loading a PacioliFile.
 * 
 * Once a program has been loaded it can be used to resolve identifiers, infer
 * types, etc. The result is a symbol table with info for all identifiers.
 *
 */
public class Program {

    private final PacioliFile file;

    private final ProgramNode ast;

    private Program(PacioliFile file, ProgramNode ast) {
        this.file = file;
        this.ast = ast;
    }

    // -------------------------------------------------------------------------
    // Getters
    // -------------------------------------------------------------------------

    public PacioliFile file() {
        return file;
    }

    public ProgramNode ast() {
        return ast;
    }

    // -------------------------------------------------------------------------
    // Loading
    // -------------------------------------------------------------------------

    public static Program load(PacioliFile file) throws Exception {
        ProgramNode ast = Parser.parseFile(file, Pacioli.CHARSET);
        return new Program(file, ast);
    }

    // -------------------------------------------------------------------------
    // Desugaring
    // -------------------------------------------------------------------------

    public Program desugar() throws PacioliException {
        ProgramNode desugared = (ProgramNode) this.ast.desugar();
        return new Program(this.file, desugared);
    }

    public Program lower() throws PacioliException {
        ProgramNode lowered = (ProgramNode) this.ast.lower();
        return new Program(this.file, lowered);
    }

    // -------------------------------------------------------------------------
    // Building symbol tables
    // -------------------------------------------------------------------------

    public PacioliTable generateInfos() throws Exception {
        PacioliTable programTable = fillTables();

        rewriteClasses(programTable);

        return programTable;
    }

    public PacioliTable analyze(PacioliTable environment) throws Exception {
        PacioliTable programTable = this.generateInfos();

        // Check for duplicates before setting the parent
        checkForDuplicates(programTable, environment);

        programTable.setParent(environment);

        resolveLocalDefinitions(programTable);
        // resolve(programTable);

        // Was for MATLAB
        // liftStatements(infos, environment);
        // resolve(infos, environment);

        transformConversions(programTable);

        inferTypes(programTable);

        return programTable;
    }

    // -------------------------------------------------------------------------
    // Rewriting overloads
    // -------------------------------------------------------------------------

    // public void rewriteOverloads(PacioliTable symbolTable) throws
    // PacioliException {
    // Pacioli.trace("Rewriting overloads for file %s", this.file.getModule());
    // programNode.rewriteOverloads();
    // }

    // -------------------------------------------------------------------------
    // Filling symbol tables
    // -------------------------------------------------------------------------

    private PacioliTable fillTables() throws Exception {

        Pacioli.trace("Filling tables for module '%s'", this.file.module());

        // Make a map from identifiers to symbol info builders for the value
        // namespace and for the type namespace.
        Map<String, ValueInfo.Builder> valueBuilders = new HashMap<>();
        Map<String, InfoBuilder<?, ? extends TypeInfo>> typeBuilders = new HashMap<>();

        // First pass, don't do class instances and value definitions
        for (Definition definition : this.ast.definitions()) {

            if (definition instanceof ClassDefinition def) {
                ClassInfo.Builder builder = ClassInfo.builder();
                builder.name(def.name())
                        .definition(def)
                        .isGlobal(true)
                        .location(def.location());
                putTypeBuilder(typeBuilders, def.name(), builder);
            } else if (definition instanceof AliasDefinition def) {
                AliasInfo.Builder builder = AliasInfo.builder();
                builder.name(def.name())
                        .definition(def)
                        .isGlobal(true)
                        .location(def.location());
                putTypeBuilder(typeBuilders, def.name(), builder);
            } else if (definition instanceof IndexSetDefinition def) {
                IndexSetInfo.Builder builder = IndexSetInfo.builder();
                builder.name(def.name())
                        .isGlobal(true)
                        .location(def.location())
                        .definition(def);
                putTypeBuilder(typeBuilders, def.name(), builder);
            } else if (definition instanceof TypeDefinition def) {
                ParametricInfo.Builder builder = ParametricInfo.builder();
                builder.name(def.name())
                        .isGlobal(true)
                        .location(def.location())
                        .definition(def);
                putTypeBuilder(typeBuilders, def.name(), builder);
            } else if (definition instanceof UnitDefinition def) {
                ScalarBaseInfo.Builder builder = ScalarBaseInfo.builder();
                builder.name(def.name())
                        .isGlobal(true)
                        .location(def.location())
                        .symbol(def.symbol)
                        .definition(def);
                putTypeBuilder(typeBuilders, def.name(), builder);
            } else if (definition instanceof UnitVectorDefinition def) {
                VectorBaseInfo.Builder builder = VectorBaseInfo.builder();
                builder.name(def.name())
                        .isGlobal(true)
                        .location(def.location())
                        .items(def.items)
                        .definition(def);
                putTypeBuilder(typeBuilders, def.name(), builder);
            } else if (definition instanceof Declaration def) {
                ValueInfo.Builder builder = ensureValueInfoBuilder(valueBuilders, def.name());
                if (builder.declaredType != null) {
                    throw new PacioliException(def.location(),
                            "Duplicate type declaration for '%s'. It is already defined in %s.",
                            def.name(),
                            builder.declaredType.location().description());
                }
                builder
                        .name(def.name())
                        .location(def.location())
                        .isMonomorphic(false)
                        .isGlobal(true)
                        .declaredType(def)
                        .isPublic(false)
                        .primitiveArgs(def.arguments().orElse(null));
            }
        }

        // Second pass, do class instances and value definitions.
        for (Definition definition : this.ast.definitions()) {
            if (definition instanceof InstanceDefinition def) {
                ClassInfo.Builder builder = (ClassInfo.Builder) typeBuilders.get(def.name());
                if (builder == null) {
                    throw new PacioliException(def.location(), "No class found for instance %s", def.name());
                }
                builder.instance(new InstanceInfo(def, genclassInstanceName()));
            } else if (definition instanceof ValueDefinition def) {
                // This overwrites any properties set by the declaration above. This is
                // desirable for the location. We prefer the definition location, otherwise we
                // get the declaration location in messages.
                ValueInfo.Builder builder = ensureValueInfoBuilder(valueBuilders, def.name());
                if (builder.definition != null) {
                    throw new PacioliException(def.location(),
                            "Duplicate definition for '%s'. It is already defined in %s.",
                            def.name(),
                            builder.definition.location().description());
                }
                builder
                        .definition(def)
                        .name(def.name())
                        .isGlobal(true)
                        .isMonomorphic(false)
                        .isPublic(false)
                        .location(def.location());

                // Extract the type declaration from a defmatrix definition. Otherwise the
                // compiler complains about missing type declarations.
                if (builder.definition.body instanceof MatrixLiteralNode body) {
                    var fakeSchema = new SchemaNode(body.location(), new ArrayList<QuantNode>(), body.typeNode);
                    var fakeDeclaration = new Declaration(body.location(), builder.definition.id, fakeSchema);
                    builder.declaredType(fakeDeclaration);
                }

                // Extract the type declaration from a defconv definition. Otherwise the
                // compiler complains about missing type declarations.
                if (builder.definition.body instanceof ConversionNode body) {
                    var fakeSchema = new SchemaNode(body.location(), new ArrayList<QuantNode>(), body.typeNode);
                    var fakeDeclaration = new Declaration(body.location(), builder.definition.id, fakeSchema);
                    builder.declaredType(fakeDeclaration);
                }
            }
        }

        // Check declarations
        for (Definition definition : this.ast.definitions()) {
            if (definition instanceof Declaration def) {
                ValueInfo.Builder builder = valueBuilders.get(def.name());
                if (!def.isPrimitive() && builder.definition == null) {
                    throw new PacioliException(def.id.location(), "No definition found for declared name %s",
                            def.name());
                }
            }
        }

        // Set the isPublic flag for exported identifiers
        for (ExportNode exportNode : this.ast.exports()) {

            for (IdentifierNode id : exportNode.identifiers) {

                String name = id.name();

                // Determine the identifier kind. Resolve possible ambiguities
                boolean valueExists = valueBuilders.containsKey(name);
                boolean typeExists = typeBuilders.containsKey(name);
                IdentifierNode.Kind kind = id.determineKind(valueExists, typeExists);

                // Find the proper info and set the documentation
                if (kind.equals(IdentifierNode.Kind.VALUE)) {
                    valueBuilders.get(name).isPublic(true);
                } else {
                    typeBuilders.get(name).isPublic(true);
                }
            }

        }

        // Add documentation
        for (Definition definition : this.ast.definitions()) {

            if (definition instanceof Documentation doc) {

                String name = doc.name();

                // Determine the doc kind. Resolve possible ambiguities
                boolean valueExists = valueBuilders.containsKey(name);
                boolean typeExists = typeBuilders.containsKey(name);
                Kind kind = doc.id.determineKind(valueExists, typeExists);

                // Find the proper info and set the documentation
                if (kind.equals(IdentifierNode.Kind.VALUE)) {
                    valueBuilders.get(name).documentation(doc);
                } else {
                    typeBuilders.get(name).documentation(doc);
                }
            }
        }

        // Create a new table to fill
        PacioliTable env = PacioliTable.empty(this.file);

        // Build the value infos and add them to the table
        for (ValueInfo.Builder builder : valueBuilders.values()) {

            ValueInfo info = builder.build();

            if (Pacioli.Options.showSymbolTableAdditions.contains(info.name())) {
                Pacioli.log("Adding type %s to %s from file %s",
                        info.name(), file.module(), file.fsFile());
            }

            env.addInfo(info);
        }

        // Build the types infos and add them to the table
        for (InfoBuilder<?, ? extends TypeInfo> builder : typeBuilders.values()) {

            TypeInfo info = builder.build();

            if (Pacioli.Options.showSymbolTableAdditions.contains(info.name())) {
                Pacioli.log("Adding value %s to %s from file %s",
                        info.name(), file.module(), file.fsFile());
            }

            env.addInfo(info);
        }

        // Add toplevels
        for (Definition def : this.ast.definitions()) {
            if (def instanceof Toplevel top) {
                env.addToplevel(top);
            }
        }

        return env;
    }

    private ValueInfo.Builder ensureValueInfoBuilder(Map<String, ValueInfo.Builder> valueTable, String name) {
        ValueInfo.Builder builder = valueTable.get(name);
        if (builder == null) {
            builder = ValueInfo.builder();
            valueTable.put(name, builder);
        }
        return builder;
    }

    private void putTypeBuilder(Map<String, InfoBuilder<?, ? extends TypeInfo>> typeBuilders, String name,
            InfoBuilder<?, ? extends TypeInfo> builder) {
        if (typeBuilders.containsKey(name)) {
            throw new PacioliException(builder.definitionLocation().orElseThrow(),
                    "Duplicate definition for '%s'. It is already defined in %s.",
                    name,
                    typeBuilders.get(name).definitionLocation().orElseThrow().description());
        }
        typeBuilders.put(name, builder);
    }
    // -------------------------------------------------------------------------
    // Resolving
    // -------------------------------------------------------------------------

    static private void checkForDuplicates(PacioliTable prog, PacioliTable environment) throws Exception {

        for (ValueInfo info : prog.values().allInfos()) {
            if (environment.values().contains(info.name())) {
                throw new PacioliException(info.location(),
                        "Definition of '%s' clashes with import from library '%s'",
                        info.name(), environment.values().lookup(info.name()).generalInfo().file().module());
            }

        }

        for (TypeInfo info : prog.types().allInfos()) {
            if (environment.types().contains(info.name())) {
                throw new PacioliException(info.location(),
                        "Definition of '%s' clashes with import from library '%s'",
                        info.name(), environment.types().lookup(info.name()).generalInfo().file().module());
            }

        }
    }

    // -------------------------------------------------------------------------
    // Resolving
    // -------------------------------------------------------------------------

    /**
     * Sets the info field on relevant AST nodes.
     * 
     * This operations modifies the AST.
     * 
     * @param environment
     * @throws Exception
     */
    static private void resolve(PacioliTable prog) throws Exception {

        Pacioli.trace("Resolving module '%s'", prog.file().module());

        List<TypeInfo> localTypeInfos = prog.types().allInfos(info -> info.isFromFile(prog.file()));

        for (TypeInfo info : localTypeInfos) {
            if (info instanceof IndexSetInfo) {
                info.definition().ifPresent(def -> {
                    if (Pacioli.Options.showResolvingDetails) {
                        Pacioli.log("Resolving index set %s", info.globalName());
                    }

                    def.resolve(prog);
                });
            }
        }

        for (TypeInfo info : localTypeInfos) {
            if (info instanceof UnitInfo) {
                info.definition().ifPresent(def -> {
                    if (Pacioli.Options.showResolvingDetails) {
                        Pacioli.log("Resolving unit %s", info.globalName());
                    }

                    def.resolve(prog);
                });
            }
        }

        for (TypeInfo info : localTypeInfos) {
            if (info instanceof ClassInfo classInfo) {
                if (Pacioli.Options.showResolvingDetails) {
                    Pacioli.log("Resolving class %s", info.globalName());
                }

                // Resolve the class definition itself
                info.definition().get().resolve(prog);

                // Resolve all class instances
                for (InstanceInfo instanceInfo : classInfo.instances()) {
                    for (ValueEquation member : instanceInfo.definition().get().members) {
                        member.body.resolve(prog);
                    }
                }
            }
        }

        for (TypeInfo info : localTypeInfos) {
            if (info instanceof ParametricInfo) {
                info.definition().ifPresent(def -> {
                    if (Pacioli.Options.showResolvingDetails) {
                        Pacioli.log("Resolving type %s", info.globalName());
                    }

                    def.resolve(prog);
                });
            }

            // This would be needed for hover info etc. How is resolving the doc identifier
            // done? It can be a value or a type!
            // nfo.generalInfo().documentation().ifPresent(doc -> {
            // doc.resolve(prog);
            // });
        }

        for (ValueInfo info : prog.values().allInfos(info -> info.isFromFile(prog.file()))) {
            info.definition().ifPresent(def -> {
                if (Pacioli.Options.showResolvingDetails) {
                    Pacioli.log("Resolving value or function %s", info.globalName());
                }

                def.resolve(prog);
            });

            info.declaration().ifPresent(decl -> {
                if (Pacioli.Options.showResolvingDetails) {
                    Pacioli.log("Resolving declaration %s", info.globalName());
                }

                decl.resolve(prog);
            });

            // This would be needed for hover info etc. How is resolving the doc identifier
            // done? It can be a value or a type!
            // nfo.generalInfo().documentation().ifPresent(doc -> {
            // doc.resolve(prog);
            // });
        }

        for (Toplevel toplevel : prog.toplevels()) {
            if (Pacioli.Options.showResolvingDetails) {
                Pacioli.log("Resolving toplevel %s", toplevel.name());
            }

            toplevel.resolve(prog);
        }
    }

    /**
     * Sets the info field on relevant AST nodes.
     * 
     * This operations modifies the AST.
     * 
     * @param environment
     * @throws Exception
     */
    static private void resolveLocalDefinitions(PacioliTable env) throws Exception {

        Pacioli.trace("Resolving module '%s'", env.file().module());

        // PacioliTable table = PacioliTable.empty(env.file());

        List<TypeInfo> localTypeInfos = env.types().allInfos(info -> info.isFromFile(env.file()));

        // List<TypeInfo> resolvedTypeInfos = env
        // .types()
        // .allInfos(info -> info.isFromFile(env.file()))
        // .stream()
        // .map(info -> info.isFromFile(env.file()) ? (TypeInfo) info.resolve(env) :
        // info)
        // .toList();

        // List<ValueInfo> resolvedValueInfos = env
        // .values()
        // .allInfos(info -> info.isFromFile(env.file()))
        // .stream()
        // .map(info -> info.isFromFile(env.file()) ? (ValueInfo) info.resolve(env) :
        // info)
        // .toList();

        // List<Toplevel> resolvedToplevels = env
        // .toplevels()
        // .stream()
        // .map(toplevel -> (Toplevel) toplevel.resolveAlt(env))
        // .toList();

        // return new PacioliTable(env.file(), resolvedValueInfos, resolvedTypeInfos,
        // resolvedToplevels);

        for (TypeInfo info : localTypeInfos) {
            info.resolve2(env);
        }

        // for (TypeInfo info : localTypeInfos) {
        // if (info instanceof IndexSetInfo) {
        // info.definition().ifPresent(def -> {
        // if (Pacioli.Options.showResolvingDetails) {
        // Pacioli.log("Resolving index set %s", info.globalName());
        // }

        // def.resolveAlt(env);
        // });
        // }
        // }

        // for (TypeInfo info : localTypeInfos) {
        // if (info instanceof UnitInfo) {
        // info.definition().ifPresent(def -> {
        // if (Pacioli.Options.showResolvingDetails) {
        // Pacioli.log("Resolving unit %s", info.globalName());
        // }

        // def.resolve(env);
        // });
        // }
        // }

        // for (TypeInfo info : localTypeInfos) {
        // if (info instanceof ClassInfo classInfo) {
        // if (Pacioli.Options.showResolvingDetails) {
        // Pacioli.log("Resolving class %s", info.globalName());
        // }

        // // Resolve the class definition itself
        // info.definition().get().resolve(env);

        // // Resolve all class instances
        // for (InstanceInfo instanceInfo : classInfo.instances()) {
        // for (ValueEquation member : instanceInfo.definition().get().members) {
        // member.body.resolve(env);
        // }
        // }
        // }
        // }

        // for (TypeInfo info : localTypeInfos) {
        // if (info instanceof ParametricInfo) {
        // info.definition().ifPresent(def -> {
        // if (Pacioli.Options.showResolvingDetails) {
        // Pacioli.log("Resolving type %s", info.globalName());
        // }

        // def.resolve(env);
        // });
        // }

        // // This would be needed for hover info etc. How is resolving the doc
        // identifier
        // // done? It can be a value or a type!
        // // nfo.generalInfo().documentation().ifPresent(doc -> {
        // // doc.resolve(prog);
        // // });
        // }

        for (ValueInfo info : env.values().allInfos(info -> info.isFromFile(env.file()))) {
            info.resolve2(env);
            // info.definition().ifPresent(def -> {
            // if (Pacioli.Options.showResolvingDetails) {
            // Pacioli.log("Resolving value or function %s", info.globalName());
            // }

            // def.resolve(env);
            // });

            // info.declaration().ifPresent(decl -> {
            // if (Pacioli.Options.showResolvingDetails) {
            // Pacioli.log("Resolving declaration %s", info.globalName());
            // }

            // decl.resolve(env);
            // });

            // This would be needed for hover info etc. How is resolving the doc identifier
            // done? It can be a value or a type!
            // nfo.generalInfo().documentation().ifPresent(doc -> {
            // doc.resolve(prog);
            // });
        }

        for (Toplevel toplevel : env.toplevels()) {
            if (Pacioli.Options.showResolvingDetails) {
                Pacioli.log("Resolving toplevel %s", toplevel.name());
            }

            toplevel.resolve(env);
        }

        // return table;
    }

    // -------------------------------------------------------------------------
    // Rewriting classes
    // -------------------------------------------------------------------------

    /**
     * Desugars the type classes. Creates types and functions for the type class
     * and instance definitions. These are added to the symbol table directly
     * and not to the program's AST.
     * 
     * The program must have been resolved.
     * 
     * @param pacioliTable
     * @throws Exception
     */
    static private void rewriteClasses(PacioliTable prog) throws Exception {

        Pacioli.trace("Rewriting classes in in module '%s'", prog.file().module());

        for (TypeInfo typeInfo : prog.types().allInfos()) {
            if (typeInfo instanceof ClassInfo classInfo) {
                rewriteClass(prog, classInfo);
            }
        }
    }

    /**
     * Creates definitions for the class and its instances and adds them to the
     * symbol table (not to the parsed program node).
     * 
     * @param classInfo
     */
    static private void rewriteClass(PacioliTable prog, ClassInfo classInfo) {

        if (Pacioli.Options.showClassRewriting) {
            Pacioli.log("\n\nRewriting class %s in module '%s'",
                    classInfo.globalName(), prog.file().module());
        }

        // Rewrite the class definition itself if it is from this program
        if (classInfo.isFromFile(prog.file())) {

            // Create class constructor
            ParametricInfo typeInfo = classInfo.generateDictionaryDefinition();
            ValueInfo constructorInfo = classInfo.generateConstructorDefinition();

            Declaration constructorDeclaration = new Declaration(
                    classInfo.location(),
                    constructorInfo.definition().get().id,
                    constructorInfo.declaration().get().typeNode);

            if (Pacioli.Options.showClassRewriting) {
                Pacioli.log("\n\nGenerated definitions for class %s:", classInfo.name());
            }

            if (Pacioli.Options.showClassRewriting) {
                Pacioli.log("\n%s", typeInfo.definition().get().pretty());
                Pacioli.log("\n%s", constructorDeclaration.pretty());
                Pacioli.log("\n%s", constructorInfo.definition().get().pretty());
            }

            prog.addInfo(constructorInfo);
            prog.addInfo(typeInfo);

            for (ValueInfo memberInfo : classInfo.generateMemberDefinitions()) {
                Declaration memberDeclaration = new Declaration(
                        memberInfo.location(),
                        new IdentifierNode(memberInfo.name(), memberInfo.location()),
                        memberInfo.declaration().get().typeNode);

                if (Pacioli.Options.showClassRewriting) {
                    Pacioli.log("\n%s", memberDeclaration.pretty());
                    if (memberInfo.definition().isPresent()) {
                        Pacioli.log("\n%s", memberInfo.definition().get().pretty());
                    }
                }

                prog.addInfo(memberInfo);
            }

        }

        if (Pacioli.Options.showClassRewriting) {
            Pacioli.log("\n\nGenerated definitions for class %s instances:", classInfo.name());
        }

        for (ValueInfo info : classInfo.generateInstanceDefinitions()) {
            if (Pacioli.Options.showClassRewriting) {
                Pacioli.log("\n%s", info.definition().get().pretty());
            }
            prog.addInfo(info);
        }
    }

    // -------------------------------------------------------------------------
    // Lifting statements
    // -------------------------------------------------------------------------

    private void liftStatements(PacioliTable program, PacioliTable env) throws Exception {

        Pacioli.trace("Lifting value statements in module '%s'", this.file.module());

        for (ValueInfo info : program.values().allInfos()) {
            if (info.definition().isPresent() && info.isFromFile(this.file)) {
                ValueDefinition definition = info.definition().get();
                definition.body = definition.body.liftStatements(this.file, program, env, ExpressionNode.class);

            }
        }
    }

    // -------------------------------------------------------------------------
    // Transforming conversions
    // -------------------------------------------------------------------------

    static private void transformConversions(PacioliTable prog) {

        Pacioli.trace("Transforming conversions in module '%s'", prog.file().module());

        for (ValueInfo info : prog.values().allInfos()) {
            if (info.definition().isPresent() && info.isFromFile(prog.file())) {
                ValueDefinition definition = info.definition().get();
                ExpressionNode newBody = new TransformConversions().expAccept(definition.body);
                definition.body = newBody;

            }
        }
    }

    // -------------------------------------------------------------------------
    // Type inference
    // -------------------------------------------------------------------------

    /**
     * Infers the type for all infos in the given PacioliTable and updates the
     * infos with it. Also updates the types of the local variables.
     */
    static private void inferTypes(PacioliTable prog) {

        Pacioli.trace("Inferring types in module '%s'", prog.file().module());

        Set<Info> discovered = new HashSet<Info>();
        Set<Info> finished = new HashSet<Info>();

        for (ValueInfo info : prog.values().localInfos()) {
            if (info.definition().isPresent()) {
                inferValueDefinitionTypeRec(prog, info, discovered, finished);
            }
        }

        // Check the types of dynamic index set definitions. Do we want to do
        // something with the Substitution that solveSubstitution returns?
        for (TypeInfo info : prog.types().localInfos()) {
            if (info instanceof IndexSetInfo i) {
                IndexSetDefinition definition = i.definition().get();
                if (definition.isDynamic()) {
                    Typing typing = definition.body().inferTyping(prog);
                    typing.solveSubstitution(false);
                }
            }
        }

        int i = 0;
        for (Toplevel toplevel : prog.toplevels()) {

            inferUsedTypes(prog, toplevel, discovered, finished);

            if (Pacioli.Options.showTypeInference) {
                Pacioli.log("\nInferring typing of toplevel %s", i++);
            }

            toplevel.type = inferExpressionTypeAndCommit(prog, toplevel.body);
        }

    }

    /**
     * Helper for inferTypes.
     */
    static private void inferValueDefinitionTypeRec(
            PacioliTable prog,
            ValueInfo info,
            Set<Info> discovered,
            Set<Info> finished) {

        if (!finished.contains(info)) {
            if (discovered.contains(info)) {
                // Pacioli.warn("Cycle in definition of %s", info.name());
            } else {
                discovered.add(info);
                inferUsedTypes(prog, info.definition().get(), discovered, finished);
                inferValueDefinitionTypeAndCommit(prog, info);
                finished.add(info);
            }
        }
    }

    /**
     * Helper for inferTypes.
     */
    static private void inferUsedTypes(
            PacioliTable prog,
            Definition definition,
            Set<Info> discovered,
            Set<Info> finished) {
        for (Info pre : definition.uses()) {
            if (pre.isGlobal() && pre instanceof ValueInfo) {
                if (pre.isFromFile(prog.file()) && pre.definition().isPresent()) {
                    inferValueDefinitionTypeRec(prog, (ValueInfo) pre, discovered, finished);
                } else {
                    ValueInfo vinfo = (ValueInfo) pre;
                    if (!vinfo.hasDeclaredType() && !vinfo.name().equals("nmode")) {
                        new PacioliException(pre.location(), "No type declared for %s", pre.name());
                    }
                }
            }
        }
    }

    /**
     * Helper for inferTypes.
     * 
     * Infers the expression's type and updates the types for local variables in
     * the definition's body.
     * 
     * Returns the inferred type.
     */
    static private TypeObject inferExpressionTypeAndCommit(PacioliTable prog, ExpressionNode expression) {
        Typing typing = expression.inferTyping(prog);

        Substitution inferenceSolution = typing.solveSubstitution(false);
        TypeObject solvedType = inferenceSolution.apply(typing.type());

        Substitution unfreshSubst = solvedType.unfreshSubstitution();
        Substitution finalLocalsSubs = unfreshSubst.compose(inferenceSolution);

        TypeObject solved = unfreshSubst.apply(solvedType);

        expression.accept(new TypeInferenceCommitVisitor(finalLocalsSubs));

        return solved.simplify();
    }

    /**
     * Helper for inferTypes.
     * 
     * Infers the info's definition type, stores it in the the info, and updates the
     * types for local variables in the definition's body.
     * 
     * Uses the declared type if it exists.
     */
    static private void inferValueDefinitionTypeAndCommit(PacioliTable prog, ValueInfo info) {

        ValueDefinition def = info.definition().get();

        boolean verbose = Pacioli.Options.traceTypeInference.contains(info.name());

        if (Pacioli.Options.showTypeInference) {
            Pacioli.log("\nInferring typing of %s", info.name());
        }

        // 1. Infer the body's typing
        Typing typing = def.body.inferTyping(prog);

        if (verbose) {
            Pacioli.log("Inferred typing of %s is %s", info.name(), typing.pretty());
        }

        try {

            // 2. Solve the typing. Don't simplify, because that might remove
            // type variables that are assigned to local variables. They are
            // needed to commit local variable types.
            Substitution inferenceSolution = typing.solveSubstitution(verbose);
            TypeObject solvedType = inferenceSolution.apply(typing.type());

            // 3. Rename to user friendly variable names
            Substitution unfreshSubst = solvedType.unfreshSubstitution();

            // 4. Simplify the type. Remember the simplification substitution for
            // the local variables commit later.
            Substitution simplification = solvedType.simplification();
            TypeObject simplified = solvedType.applySubstitution(simplification);
            TypeObject solved = unfreshSubst.apply(simplified);

            if (verbose) {
                Pacioli.log("Solved type of %s is\n    %s",
                        info.name(),
                        Pacioli.Options.printTypesAsString ? solvedType.toString() : solved.pretty());
                Pacioli.log("Simple type of %s is\n    %s",
                        info.name(),
                        Pacioli.Options.printTypesAsString ? solvedType.simplify().toString()
                                : solved.simplify().pretty());
                if (Pacioli.Options.showTypeInference) {
                    Pacioli.log("Generalized type of %s is\n    %s",
                            info.name(),
                            Pacioli.Options.printTypesAsString ? solvedType.simplify().generalize().toString()
                                    : solved.simplify().generalize().pretty());
                }
            }

            // 5. Determine the substitution to update the local variables and the type to
            // store as the inferred type. Local variables are updated with the same
            // solution, simplification and renaming as the definition type.
            Substitution finalLocalsSubs = unfreshSubst.compose(simplification).compose(inferenceSolution);
            TypeObject inferredType = solved.properIndexSets();

            // 6. Check the validity of the declared type
            var declared = info.declaredType();
            if (info.isFromFile(prog.file()) && declared.isPresent()) {

                Schema declaredSchema = (Schema) declared.get();

                TypeObject declaredType = declaredSchema
                        .instantiate()
                        .reduce(i -> i.location().file().equals(info.location().file()));

                TypeObject instantiatedType = solvedType.generalize().instantiate();

                if (Pacioli.Options.showTypeInference || verbose) {
                    Pacioli.log(
                            "Checking inferred type\n  %s\nagainst declared type\n  %s",
                            instantiatedType.unfresh().properIndexSets().pretty(),
                            declaredType.unfresh().properIndexSets().pretty());
                }

                if (!declaredType.isInstanceOf(instantiatedType)) {
                    throw new RuntimeException("Type error",
                            new PacioliException(info.location(),
                                    "Declared type\n\n  %s\n\ndoes not specialize the inferred type\n\n  %s\n",
                                    declaredType.unfresh().properIndexSets().pretty(),
                                    instantiatedType.unfresh().properIndexSets().pretty()));
                }

                // 7.a Get the declared type with the code's variable names. We want to use
                // these variable names so they match the declared type when showing hover
                // messages.
                TypeObject declaredTypeBody = declaredSchema.type()
                        .reduce(i -> i.location().file().equals(info.location().file()));

                // 7.b Match the inferred type and the declared type.
                Substitution unifSubs = solvedType.match(declaredTypeBody);

                // 7.c Update finalLocalsSubs and inferredType for the type declaration case
                finalLocalsSubs = unifSubs.compose(inferenceSolution);
                inferredType = unifSubs.apply(solvedType);
            }

            // 8. Update the local variable types and store the inferred type
            // The commit visitor does the normalizeMatrixTypes that is done
            // for the infered type above!
            def.body.accept(new TypeInferenceCommitVisitor(finalLocalsSubs));
            info.setinferredType(inferredType.generalize());

        } catch (PacioliException e) {
            throw new RuntimeException("Type error",
                    e.location() == null ? new PacioliException(info.location(), e.getMessage()) : e);
        }

    }

    // -------------------------------------------------------------------------
    // Fresh class instance names
    // -------------------------------------------------------------------------

    private static int classInstanceCounter = 0;

    private String genclassInstanceName() {
        return String.format("_inst_%s", classInstanceCounter++);
    }
}
