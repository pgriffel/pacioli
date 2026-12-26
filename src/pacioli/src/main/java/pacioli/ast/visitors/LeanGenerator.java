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

package pacioli.ast.visitors;

import java.io.StringWriter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Stack;
import java.util.stream.Collectors;

import pacioli.ast.Node;
import pacioli.ast.Traversal;
import pacioli.ast.definition.IndexSetDefinition;
import pacioli.ast.definition.Toplevel;
import pacioli.ast.definition.TypeDefinition;
import pacioli.ast.definition.ValueDefinition;
import pacioli.ast.expression.ApplicationNode;
import pacioli.ast.expression.AssignmentNode;
import pacioli.ast.expression.BranchNode;
import pacioli.ast.expression.ComprehensionNode;
import pacioli.ast.expression.ConstNode;
import pacioli.ast.expression.ConversionNode;
import pacioli.ast.expression.ExpressionNode;
import pacioli.ast.expression.ForNode;
import pacioli.ast.expression.ForTupleNode;
import pacioli.ast.expression.IdentifierNode;
import pacioli.ast.expression.IfStatementNode;
import pacioli.ast.expression.KeyNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetBindingNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.LetTupleBindingNode;
import pacioli.ast.expression.ListLiteralNode;
import pacioli.ast.expression.SetLiteralNode;
import pacioli.ast.expression.MatrixLiteralNode;
import pacioli.ast.expression.MatrixTypeNode;
import pacioli.ast.expression.ProjectionNode;
import pacioli.ast.expression.ReturnNode;
import pacioli.ast.expression.ReturnVoidNode;
import pacioli.ast.expression.SequenceNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.expression.StringNode;
import pacioli.ast.expression.TupleAssignmentNode;
import pacioli.ast.expression.WhileNode;
import pacioli.ast.expression.ComprehensionNode.AssignmentClause;
import pacioli.ast.expression.ComprehensionNode.FilterClause;
import pacioli.ast.expression.ComprehensionNode.GeneratorClause;
import pacioli.ast.expression.ComprehensionNode.TupleAssignmentClause;
import pacioli.ast.expression.ComprehensionNode.TupleGeneratorClause;
import pacioli.compiler.CompilationSettings;
import pacioli.compiler.CompilationSettings.Target;
import pacioli.compiler.PacioliException;
import pacioli.compiler.Printer;
import pacioli.symboltable.info.ValueInfo;
import pacioli.types.ast.FunctionTypeNode;
import pacioli.types.ast.TypeApplicationNode;
import pacioli.types.type.FunctionType;
import pacioli.types.type.ParametricType;
import pacioli.types.type.Schema;
import pacioli.types.type.TypeObject;
import pacioli.types.visitors.LeanPrinter;

/**
 * Turns an AST into Lean. The AST does not have to be desugared, but it must
 * have been analyzed (resolving, type inference, etc.)
 */
public class LeanGenerator implements Traversal {
    private static final boolean FANCY_PROPS = true; // feature flag
    private static final boolean TUPLE_TYPES = false; // feature flag

    private static final List<String> INVALID_NAMES = Arrays.asList("fun", "catch");

    private static final String LOCALS_PREFIX = "";

    /**
     * Switches for the generator. Depend on the target (see constructor).
     */
    private final boolean longNames;
    private final boolean preferNative;
    private final boolean noncomputable;
    private final boolean lemmasTheoremsAndAxioms;
    private final boolean rewriteBranchNode;

    /**
     * Dynamic switch to target Prop instead of Bool for logical opeators (∧ ∨ ¬
     * instead of && || ! etc.)
     */
    private boolean booleansAsProp = false;

    private final Stack<Integer> precedenceStack = new Stack<Integer>();

    private final Printer out;

    private final CompilationSettings settings;

    public LeanGenerator(Printer printWriter, CompilationSettings settings) {
        this.out = printWriter;

        this.settings = settings;

        Target target = settings.target();

        this.longNames = target.equals(Target.LEAN);
        this.preferNative = !target.equals(Target.LEAN);
        this.noncomputable = target.equals(Target.LEANEST);
        this.lemmasTheoremsAndAxioms = target.equals(Target.LEANEST);
        this.rewriteBranchNode = target.equals(Target.LEANEST);

        precedenceStack.push(0);
    }

    @Override
    public void traverse(TypeDefinition node) {

        // For now types are reduced, so no translation needed for type definitions

        // out.format("-- def %s %s := %s -- TODO ytpe",
        // node.name(),
        // node.lhs.evalType().printAsLean(settings.target()),
        // node.rhs.evalType().reduce(info -> true).printAsLean(settings.target()));
        // out.newline();

        // out.write("deftype ");
        // out.write(node.createContext().asLean());
        // node.lhs.accept(this);
        // out.write(" = ");
        // newline();
        // out.write(" ");
        // node.rhs.accept(this);
        // out.write(";");

        // out.newline();
    }

    @Override
    public void traverse(IndexSetDefinition node) {

        if (!node.isDynamic()) {
            out.format("def %s : Nat := %s", node.name(), node.items().size());
        } else {
            out.format("def %s : Nat := length %s -- TODO: proper Lean length function",
                    node.name(),
                    node.body().asLean(settings));
        }

        out.newline();
    }

    @Override
    public void traverse(Toplevel node) {
        out.newline();
        out.write("#eval ");
        node.body.accept(this);
        out.newline();
    }

    @Override
    public void traverse(ValueDefinition node) {
        String name = node.id.name();

        booleansAsProp = true;

        if (lemmasTheoremsAndAxioms && name.startsWith("lemma_")) {
            this.generateLemmaTheoremOrAxiom(node, "lemma");
        } else if (lemmasTheoremsAndAxioms && name.startsWith("theorem_")) {
            this.generateLemmaTheoremOrAxiom(node, "theorem");
        } else if (lemmasTheoremsAndAxioms && name.startsWith("axiom_")) {
            this.generateLemmaTheoremOrAxiom(node, "axiom");
        } else if (lemmasTheoremsAndAxioms && name.startsWith("prop_")) {
            if (FANCY_PROPS) {
                this.generatePropForAll(node);
            } else {
                this.generateProp(node);
            }
        } else {
            booleansAsProp = false;

            this.generateDef(node);
        }
    }

    private void generateDef(ValueDefinition node) {
        ValueInfo info = node.getInfo();

        out.write(this.noncomputable ? "noncomputable def " : "def ");

        node.id.accept(this);

        if (node.body instanceof LambdaNode lam &&
                info.inferredType() instanceof Schema schema &&
                schema.type() instanceof FunctionType ft) {

            String tcString = schema.generateContext().asLean();

            out.print(tcString.isEmpty() ? "" : " ");
            out.write(tcString);

            this.generateLambdaDef(lam, ft);
        } else {

            // The type schema prints the ':'
            out.write(" ");
            out.write(info.inferredType().reduce(i -> true).printAsLean(this.settings.target()));
            out.write(" := ");

            out.newlineUp();

            node.body.accept(this);
        }

        out.newlineDown();
    }

    private void generateLambdaDef(LambdaNode node, FunctionType typeObject) {

        out.write(" (args : ");
        writeLambdaTupleType(node);
        out.write(") : ");
        out.write(typeObject.range().reduce(info -> true).printAsLean(this.settings.target()));
        out.write(" := ");

        out.newlineUp();

        out.write("let (");
        writeLambdaArgs(node);
        out.write(") := args; ");

        out.newline();

        node.expression.accept(this);
    }

    private void generateProp(ValueDefinition node) {
        ValueInfo info = node.getInfo();

        TypeObject type = info.inferredType().reduce(i -> true);

        if (node.body instanceof LambdaNode lambda &&
                type instanceof Schema schema &&
                schema.type() instanceof FunctionType fun &&
                fun.range() instanceof ParametricType p &&
                p.op().name().equals("Boole")) {

            out.write("def ");

            out.write(node.id.name());

            // Write implicits for type variables.
            String implicits = schema.generateContext().asLean();

            if (!implicits.isEmpty()) {
                out.write(" ");
            }

            out.write(implicits);

            // Write the arguments
            if (lambda.arguments.isEmpty()) {
                out.write(" : ");
            } else {
                if (TUPLE_TYPES) {
                    out.write(" (args : ");

                    this.writeLambdaTupleType(lambda);

                    out.write(") : ");
                } else {
                    out.write(" ");

                    out.write(typedLambdaArgs(lambda));

                    out.write(" : ");
                }
            }

            out.write("Prop :=");

            out.newlineUp();

            if (TUPLE_TYPES) {
                out.write("let (");
                out.write(String.join(", ", lambda.arguments));
                out.write(") := args");

                out.newline();
            }

            // Write the body
            lambda.expression.accept(this);

            out.newlineDown();

        } else {
            throw new PacioliException(node.location(),
                    "Expected a predicate since it is a prop. A prop must be a function of type Boole.");
        }

    }

    private void generatePropForAll(ValueDefinition node) {
        ValueInfo info = node.getInfo();

        TypeObject type = info.inferredType().reduce(i -> true);

        if (node.body instanceof LambdaNode lambda &&
                type instanceof Schema schema &&
                schema.type() instanceof FunctionType fun &&
                fun.range() instanceof ParametricType p &&
                p.op().name().equals("Boole")) {

            out.mark();

            out.write("def ");

            out.write(node.id.name());

            out.write(" : Prop :=");

            // Write the arguments
            if (lambda.arguments.isEmpty()) {
                out.write(" ");
            } else {
                out.newlineUp();

                out.write("∀");

                // Write implicits for type variables.
                String implicits = schema.generateContext().asLean();

                if (!implicits.isEmpty()) {
                    out.write(" ");
                }

                out.write(implicits);

                if (TUPLE_TYPES) {
                    out.write(" (args : ");

                    this.writeLambdaTupleType(lambda);

                    out.write("), ");
                } else {
                    out.write(" ");

                    out.write(typedLambdaArgs(lambda));

                    out.write(", ");
                }
            }

            out.newlineUp();

            if (TUPLE_TYPES) {
                out.write("let (");
                out.write(String.join(", ", lambda.arguments));
                out.write(") := args");

                out.newline();
            }

            // Write the body
            lambda.expression.accept(this);

            out.newline();

            out.unmark();

        } else {
            throw new PacioliException(node.location(),
                    "Expected a predicate since it is a prop. A prop must be a function of type Boole.");
        }

    }

    private void generateLemmaTheoremOrAxiom(ValueDefinition node, String prefix) {
        ValueInfo info = node.getInfo();

        TypeObject type = info.inferredType().reduce(i -> true);

        if (node.body instanceof LambdaNode lambda &&
                type instanceof Schema schema &&
                schema.type() instanceof FunctionType fun &&
                fun.range() instanceof ParametricType p &&
                p.op().name().equals("Boole")) {

            // Write the name. The prefix including the underscore is stripped.
            out.write(prefix);

            out.write(" ");

            String name = node.id.name().substring(prefix.length() + 1);

            if (name.isEmpty()) {
                throw new PacioliException(node.location(), "Cannot have an empty name.");
            }

            out.write(name);

            // Write implicits for type variables.
            String implicits = schema.generateContext().asLean();

            if (!implicits.isEmpty()) {
                out.write(" ");
            }

            out.write(implicits);

            // Write the arguments
            if (lambda.arguments.isEmpty()) {
                out.write(" : ");
            } else {
                if (TUPLE_TYPES) {
                    out.write(" (args : ");

                    this.writeLambdaTupleType(lambda);

                    out.write(") : ");
                } else {
                    out.write(" ");

                    out.write(typedLambdaArgs(lambda));

                    out.write(" : ");
                }
            }

            out.newlineUp();

            if (TUPLE_TYPES) {
                out.write("let (");
                out.write(String.join(", ", lambda.arguments));
                out.write(") := args");

                out.newline();
            }

            // Write the body
            lambda.expression.accept(this);

            // Write the proof by sorry if not an axiom
            if (!prefix.equals("axiom")) {
                out.write(" :=");
                out.newline();
                out.write("by sorry");
            }

            out.newlineDown();

        } else {
            throw new PacioliException(node.location(),
                    "Expected a predicate since it is a lemma. A lemma must be a function of type Boole.");
        }

    }

    // These are Pacioli numbers. Lean numbers below!!!
    String yo = """
             1 right        TO;
             2 nonassoc     EQUIV, FOLLOWSFROM, IMPLIES;
             3 left         AND, OR;
             4 nonassoc     EQL, APPR_EQL, LEQ, GTQ, NEQ, LE, GT;
             5 left         APPEND;
             6 left         PLUS, NEG;
             7 left         MOD;
             8 left         MULT, MMULT, DIV, MDIV, LEFTDIV, MLEFTDIV, LSCALE, RSCALE, LSCALEDOWN, RSCALEDOWN;
             9 left         PER;
            10 left         HAT, MEXPT;
            11 right        TRANS, RECI, DIMINV;
            12 left         LPAR;
            """;

    // These are Lean numbers.
    String yo2 = """
             1 right        TO;
             2 nonassoc     EQUIV, FOLLOWSFROM, IMPLIES;
             3 left         AND, OR;
             4 nonassoc     EQL, APPR_EQL, LEQ, GTQ, NEQ, LE, GT;
             5 left         APPEND;
             6 left         PLUS, NEG;
             7 left         MOD;
             8 left         DIV, MDIV, LEFTDIV, MLEFTDIV, LSCALEDOWN, RSCALEDOWN;
             9 left         MULT, MMULT,
            10 left         LSCALE, RSCALE
            11 left         PER;
            12 left         HAT, MEXPT;
            13 right        TRANS, RECI, DIMINV;
            14 left         LPAR;
            """;

    private void writeOperation(
            List<ExpressionNode> arguments,
            String operator,
            Integer operatorPrecedence,
            Integer parentPrecedence) {

        // the leftIsApp and rightIsApp checks ensure that the precedence
        // only works when operations occur DIRECTLY in other operations.
        // Any other nodes push 0 on the stack to reset the precedence.
        // This solves the unnecessary parenethesis in e.g. expression
        // 1 / sqrt ((norm (v) ⊙ norm (w)))

        if (parentPrecedence >= operatorPrecedence) {
            out.write("(");
        }

        boolean leftIsApp = arguments.get(0) instanceof ApplicationNode;
        this.precedenceStack.push(leftIsApp ? operatorPrecedence - 1 : 0);
        arguments.get(0).accept(this);
        this.precedenceStack.pop();

        out.write(" ");
        out.write(operator);
        out.write(" ");

        boolean rightIsApp = arguments.get(1) instanceof ApplicationNode;
        this.precedenceStack.push(rightIsApp ? operatorPrecedence : 0);
        arguments.get(1).accept(this);
        this.precedenceStack.pop();

        if (parentPrecedence >= operatorPrecedence) {
            out.write(")");
        }
    }

    @Override
    public void traverse(ApplicationNode node) {
        if (this.preferNative) {
            String fun = node.function.asLean(settings);
            Integer prec = this.precedenceStack.lastElement();

            switch (fun) {
                case "mmult": {
                    writeOperation(node.arguments, "*", 9, prec);
                    break;
                }
                case "sum": {
                    writeOperation(node.arguments, "+", 6, prec);
                    break;
                }
                case "minus": {
                    writeOperation(node.arguments, "-", 6, prec);
                    break;
                }
                case "multiply": {
                    writeOperation(node.arguments, "⊙", 9, prec);
                    break;
                }
                case "divide": {
                    writeOperation(node.arguments, "/", 8, prec);
                    break;
                }
                case "equal": {
                    writeOperation(node.arguments, booleansAsProp ? "=" : "==", 4, prec);
                    break;
                }
                case "less": {
                    writeOperation(node.arguments, "<", 4, prec);
                    break;
                }
                case "less_eq": {
                    writeOperation(node.arguments, "≤", 4, prec);
                    break;
                }
                case "greater": {
                    writeOperation(node.arguments, ">", 4, prec);
                    break;
                }
                case "greater_eq": {
                    writeOperation(node.arguments, "≥", 4, prec);
                    break;
                }
                case "not_equal": {
                    writeOperation(node.arguments, booleansAsProp ? "≠" : "!=", 4, prec);
                    break;
                }
                case "scale": {
                    writeOperation(node.arguments, "•", 10, prec);
                    break;
                }
                case "negative": {
                    out.write("-");
                    node.arguments.get(0).accept(this);
                    break;
                }
                case "not": {
                    out.write(booleansAsProp ? "¬" : "!");
                    node.arguments.get(0).accept(this);
                    break;
                }
                // case "expt": {
                // writeOperation(node.arguments, "^", 12, prec);
                // break;
                // }
                case "scale_down": {
                    ExpressionNode app = new ApplicationNode(
                            new IdentifierNode("scale", node.location()),
                            Arrays.asList(
                                    new ApplicationNode(
                                            new IdentifierNode("divide", node.location()),
                                            Arrays.asList(
                                                    new ConstNode("1", node.location()),
                                                    node.arguments.get(1)),
                                            node.location()),
                                    node.arguments.get(0)),
                            node.location());

                    app.accept(this);
                    break;
                }
                case "equiv": {
                    writeOperation(node.arguments, booleansAsProp ? "↔" : "=", 2, prec);
                    break;
                }

                default: {
                    this.precedenceStack.push(0);
                    this.printApplication(node);
                    this.precedenceStack.pop();
                }
            }
        } else {
            this.printApplication(node);
        }
    }

    private void printApplication(ApplicationNode node) {
        out.mark();

        if (node.function instanceof IdentifierNode funId) {
            out.format("%s", this.longNames ? funId.info().globalName() : safeIdentifierName(funId));
        } else {
            out.print("(");
            node.function.accept(this);
            out.print(")");
        }

        out.write(" (");
        Boolean sep = false;
        boolean allIdents = true;
        for (Node arg : node.arguments) {
            if (!(arg instanceof IdentifierNode || arg instanceof KeyNode || arg instanceof ConstNode)) {
                allIdents = false;
            }
        }
        boolean wrap = !allIdents && node.arguments.size() > 1;
        for (Node arg : node.arguments) {
            if (sep) {
                out.write(", ");
                if (wrap) {
                    out.newline();
                }
            } else {
                if (wrap) {
                    out.newlineUp();
                }
                sep = true;
            }
            arg.accept(this);
        }
        out.write(")");
        out.unmark();
    }

    @Override
    public void traverse(BranchNode node) {
        // Reverse of grammar rules
        // x ==> y - if x then y else true
        // x <== y - if y then x else true (follows_from becomes implies)
        // x and y - if x then y else false
        // x or y - if x then true else y
        if (rewriteBranchNode && isBoole(node.negative, "true")) {
            if (booleansAsProp) {
                node.test.accept(this);
                out.write(" → ");
                node.positive.accept(this);
            } else {
                out.write("!");
                node.test.accept(this);
                out.write(" || ");
                node.positive.accept(this);
            }
        } else if (rewriteBranchNode && isBoole(node.negative, "false")) {
            node.test.accept(this);
            out.write(booleansAsProp ? " ∧ " : " && ");
            node.positive.accept(this);
        } else if (rewriteBranchNode && isBoole(node.positive, "true")) {
            node.test.accept(this);
            out.write(booleansAsProp ? " ∨ " : " || ");
            node.negative.accept(this);
        } else {
            out.mark();
            out.write("if ");
            node.test.accept(this);
            out.write(" then ");
            out.newlineUp();
            node.positive.accept(this);
            out.newlineDown();
            out.write(" else ");
            out.newlineUp();
            node.negative.accept(this);
            out.unmark();
        }
    }

    private boolean isBoole(ExpressionNode node, String value) {
        return node instanceof ConstNode neg && neg.valueString().equals(value);
    }

    @Override
    public void traverse(ConstNode node) {
        String value = node.valueString();
        if (value.equals("true") || value.equals("false")) {
            out.format("%s", value);
        } else {
            out.format("(%s : Mat 1 1)", value);
        }
    }

    @Override
    public void traverse(ConversionNode node) {
        out.format("-- TODO: conversion %s", "node.typeNode.evalType().printAsLean()");
    }

    @Override
    public void traverse(IdentifierNode node) {
        if (longNames) {
            String full = node.info().isGlobal()
                    ? node.info().globalName()
                    : LOCALS_PREFIX + node.name();

            out.format("%s", full);
        } else {
            String name = safeIdentifierName(node);
            out.write(name.equals("_") ? "_one_" : name);
        }
    }

    private static String safeIdentifierName(IdentifierNode node) {
        String name = node.name();

        if (INVALID_NAMES.contains(name)) {
            return "_" + name + "_";
        } else {
            return name;
        }
    }

    private static String safeIdentifierNameForLet(String name) {
        if (INVALID_NAMES.contains(name)) {
            return "_" + name + "_";
        } else {
            return name;
        }
    }

    @Override
    public void traverse(IfStatementNode node) {
        out.write("if ");
        node.getMainCase().condition().accept(this);
        out.write(" then");
        out.newlineUp();
        node.getMainCase().body().accept(this);
        out.newlineDown();

        for (IfStatementNode.Case clause : node.getOtherCases()) {
            out.write("else if ");
            clause.condition().accept(this);
            out.write(" then");
            out.newlineUp();
            clause.body().accept(this);
            out.newlineDown();
        }

        if (node.getDefault().isPresent()) {
            out.write("else");
            out.newlineUp();
            node.getDefault().get().accept(this);
            out.newlineDown();
        }
    }

    @Override
    public void traverse(KeyNode node) {
        out.format("(coord %s %s)", node.size(), node.position());
    }

    @Override
    public void traverse(LambdaNode node) {
        out.mark();

        out.write("fun (args : ");
        writeLambdaTupleType(node);
        out.write(") => ");

        out.newlineUp();

        out.write("let (");
        writeLambdaArgs(node);
        out.write(") := args; ");

        out.newline();

        node.expression.accept(this);

        out.unmark();
    }

    private void writeLambdaArgs(LambdaNode node) {
        out.write(node.arguments.stream()
                .map(arg -> LOCALS_PREFIX + safeIdentifierNameForLet(arg))
                .collect(Collectors.joining(", ")));
    }

    private void writeLambdaTupleType(LambdaNode node) {

        var args = new ArrayList<TypeObject>();

        for (String arg : node.arguments) {
            TypeObject type = node.getInferredType(arg).reduce(info -> true);

            args.add(type);
        }

        if (args.isEmpty()) {
            out.write("Unit");
        } else {
            LeanPrinter.writeTupleArguments(out, this.settings.target(), args);
        }
    }

    private String typedLambdaArgs(LambdaNode node) {
        return node.arguments
                .stream()
                .map(arg -> String.format("(%s : %s)",
                        arg,
                        node.getInferredType(arg).printAsLean(settings.target())))
                .collect(Collectors.joining(" "));
    }

    @Override
    public void traverse(LetNode node) {
        out.write("let ");
        if (node.binding instanceof LetBindingNode binding) {
            out.write(LOCALS_PREFIX + safeIdentifierNameForLet(binding.var));
            out.write(" := ");
            binding.value.accept(this);
        } else {
            node.binding.accept(this);
        }
        out.write("; ");
        out.newline();
        node.body.accept(this);
    }

    @Override
    public void traverse(LetTupleBindingNode node) {
        out.write("(");
        Boolean first = true;
        for (IdentifierNode var : node.vars) {
            if (!first)
                out.write(",");
            first = false;
            out.write(safeIdentifierName(var));
        }
        out.write(") := ");
        node.value.accept(this);
    }

    @Override
    public void traverse(MatrixLiteralNode node) {
        out.write("make_matrix [");
        boolean first = true;
        for (MatrixLiteralNode.PositionedValueDecl decl : node.positionedValueDecls()) {
            if (!first) {
                out.write(", ");
            }
            first = false;
            out.write("(");
            out.write("⟨");
            out.write(Integer.toString(decl.row));
            out.write(", by decide⟩");
            out.write(", ");
            out.write("⟨");
            out.write(Integer.toString(decl.column));
            out.write(", by decide⟩");
            out.write(", ");
            out.write(decl.valueDecl.value);
            out.write(")");
        }
        out.write("]");
    }

    @Override
    public void traverse(MatrixTypeNode node) {
        // create matrix of right size containing 1 everywhere
        out.format("%s", node.evalType().printAsLean(settings.target()).replace("Mat", "_unit"));
    }

    @Override
    public void traverse(ProjectionNode node) {
        out.write("-- TODO: projection");
    }

    @Override
    public void traverse(ReturnNode node) {
        out.write("return ");
        node.value.accept(this);
    }

    @Override
    public void traverse(ReturnVoidNode node) {
        out.write("return ()");
    }

    @Override
    public void traverse(SequenceNode node) {
        if (node.items.isEmpty()) {
            out.write("()");
        } else {
            boolean first = true;

            for (Node item : node.items) {
                if (first) {
                    first = false;
                } else {
                    out.newline();
                }

                item.accept(this);
            }
        }
    }

    @Override
    public void traverse(StatementNode node) {

        out.mark();
        Set<String> assignedVariables = new HashSet<>();
        for (IdentifierNode id : node.body.locallyAssignedVariables()) {
            assignedVariables.add(safeIdentifierName(id));
        }

        List<String> shadowed = new ArrayList<>();
        List<String> nonShadowed = new ArrayList<>();

        for (String id : assignedVariables) {
            if (node.shadowed.contains(id)) {
                shadowed.add(LOCALS_PREFIX + id);
            } else {
                nonShadowed.add(LOCALS_PREFIX + id);
            }
        }

        if (shadowed.size() > 0) {
            out.write("(fun (");
            out.write(String.join(" ", shadowed));
            out.write(") => ");
            out.newlineUp();
        }

        out.write("Id.run do");
        out.newline();

        for (String id : nonShadowed) {
            out.write("let mut " + id + " := default");
            out.newline();
        }

        for (String id : shadowed) {
            out.write("let mut " + id + " := " + id);
            out.newline();
        }

        node.body.accept(this);
        out.newline();

        // Close the lambda application
        if (shadowed.size() > 0) {
            out.write(") (");
            out.write(String.join(", ", shadowed));
            out.write(")");
        }

        out.unmark();
    }

    @Override
    public void traverse(StringNode node) {
        StringWriter writer = new StringWriter();

        writer.write('"');
        writer.write(node.valueString().replace("\\", "\\\\").replace("\n", "\\n").replace("\"", "\\\""));
        writer.write('"');
        out.print(writer.toString());
    }

    @Override
    public void traverse(AssignmentNode node) {
        node.var.accept(this);
        out.write(" := ");
        node.value.accept(this);
    }

    @Override
    public void traverse(TupleAssignmentNode node) {
        final List<String> names = new ArrayList<String>();

        for (IdentifierNode id : node.vars) {
            names.add(LOCALS_PREFIX + safeIdentifierName(id));
        }

        out.write("(");
        out.write(String.join(", ", names));
        out.write(") := ");
        node.tuple.accept(this);
    }

    @Override
    public void traverse(WhileNode node) {
        out.mark();
        out.format("while ");
        node.test.accept(this);
        out.write(" do");
        out.newlineUp();
        node.body.accept(this);
        out.unmark();
    }

    @Override
    public void traverse(ForNode node) {
        out.mark();
        out.write("for ");
        out.write(LOCALS_PREFIX + safeIdentifierName(node.var));
        out.write(" in ");
        node.items.accept(this);
        out.write(" do ");
        out.newlineUp();
        node.body.accept(this);
        out.newlineDown();
        out.unmark();
    }

    @Override
    public void traverse(ForTupleNode node) {
        out.mark();
        out.write("TODO: AI crap. List.map (fun x => ");
        out.write("let (");
        for (int i = 0; i < node.vars.size(); i++) {
            if (i > 0) {
                out.write(", ");
            }
            out.write(safeIdentifierName(node.vars.get(i)));
        }
        out.write(") := x; ");
        node.body.accept(this);
        out.write(") ");
        node.items.accept(this);
        out.unmark();
    }

    // @Override
    // public void traverse(LetNode node) {
    // node.asApplication().accept(this);
    // }

    @Override
    public void traverse(ListLiteralNode node) {
        out.write("[");
        Boolean sep = false;
        for (Node arg : node.elements) {
            if (sep) {
                out.write(", ");
            } else {
                sep = true;
            }
            arg.accept(this);
        }
        out.write("]");
    }

    @Override
    public void traverse(SetLiteralNode node) {
        out.write("{");
        boolean first = true;
        for (Node arg : node.elements) {
            if (!first) {
                out.write(", ");
            }
            first = false;
            arg.accept(this);
        }
        out.write("}");
    }

    @Override
    public void traverse(FunctionTypeNode node) {

        if (node.domain instanceof TypeApplicationNode app && app.op.name().equals("Tuple")) {
            out.write("(");
            out.writeCommaSeparated(app.args, this);
            out.write(app.args.stream()
                    .map(x -> x.asLean(settings))
                    .collect(Collectors.joining(" x ")));
            out.write(")");
        } else {
            node.domain.accept(this);
        }
        out.write(" -> ");
        node.range.accept(this);
    }

    @Override
    public void traverse(ComprehensionNode node) {
        out.write("[ ");

        node.expression.accept(this);

        out.write(" | ");

        out.mark();

        boolean first = true;

        for (var clause : node.clauses) {
            if (!first) {
                out.write(", ");
                out.newline();
            }
            clause.accept(this);
            first = false;
        }

        out.write(" ]");

        out.unmark();
    }

    @Override
    public void traverse(GeneratorClause node) {
        out.write("for ");
        node.id.accept(this);
        out.write(" in ");
        node.expression.accept(this);
    }

    @Override
    public void traverse(FilterClause node) {
        out.write("if ");
        node.expression.accept(this);
    }

    @Override
    public void traverse(TupleGeneratorClause node) {
        out.write("for (");
        out.write(String.join(", ", node.varNames()));
        out.write(") in ");
        node.expression.accept(this);
    }

    @Override
    public void traverse(AssignmentClause node) {
        out.write("let ");
        node.id.accept(this);
        out.write(" := ");
        node.value.accept(this);
    }

    @Override
    public void traverse(TupleAssignmentClause node) {
        out.write("let (");
        out.write(String.join(", ", node.varNames()));
        out.write(") := ");
        node.value.accept(this);
    }
}
