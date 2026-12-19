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

package pacioli.types;

import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import pacioli.Pacioli;
import pacioli.ast.definition.IndexSetDefinition;
import pacioli.ast.expression.ApplicationNode;
import pacioli.compiler.Location;
import pacioli.compiler.PacioliException;
import pacioli.compiler.Printable;
import pacioli.types.type.TypeObject;
import pacioli.types.type.Var;
import pacioli.types.type.matrix.MatrixBase;
import pacioli.types.type.matrix.MatrixType;
import pacioli.types.type.matrix.ScalarBase;
import pacioli.types.type.matrix.VectorBase;
import uom.Unit;

/**
 * Solver for type inference constraints.
 * 
 * Based on:
 * Bastiaan J. Heeren, Top Quality Type Error Messages, PhD Thesis,
 * Universiteit Utrecht, The Netherlands, 2005
 */
public class ConstraintSet implements Printable {

    public static int DEPTH = 0;

    private final List<EqualityConstraint> equalityConstaints = new ArrayList<EqualityConstraint>();
    private final List<InstanceConstraint> instanceConstaints = new ArrayList<InstanceConstraint>();
    private final List<UnitConstraint<ScalarBase>> unitConstaints = new ArrayList<>();
    private final List<UnitConstraint<VectorBase>> vectorUnitConstaints = new ArrayList<>();
    private final List<NModeConstraint> nModeConstaints = new ArrayList<NModeConstraint>();

    class EqualityConstraint {

        public final TypeObject lhs;
        public final TypeObject rhs;
        public final String reason;
        public final Location location;

        public EqualityConstraint(TypeObject lhs, TypeObject rhs, String reason, Location location) {
            this.lhs = lhs;
            this.rhs = rhs;
            this.reason = reason;
            this.location = location;
        }
    }

    class InstanceConstraint {

        public final TypeObject lhs;
        public final TypeObject rhs;
        public String reason;
        public Location location;
        public final Set<Var> freeVars;

        public InstanceConstraint(TypeObject lhs, TypeObject rhs, Set<Var> freeVars, String reason, Location location) {
            this.lhs = lhs;
            this.rhs = rhs;
            this.reason = reason;
            this.freeVars = freeVars;
            this.location = location;
        }

        // Note that typeVars() is not freeVars(). TODO: use freeVars here or create
        // a new method that properly handles freeVars.
        public Set<Var> typeVars() {
            Set<Var> vars = lhs.typeVars();
            vars.addAll(rhs.typeVars());
            vars.addAll(freeVars);
            return vars;
        }

        public InstanceConstraint applySubstitution(Substitution subs) {
            Set<Var> newFreeVars = new HashSet<Var>();
            for (Var freeVar : freeVars) {
                TypeObject freeVarType = subs.apply((TypeObject) freeVar); // freeVar.applySubstitution(subs);
                for (Var var : freeVarType.typeVars()) {
                    newFreeVars.add(var);
                }
            }
            return new InstanceConstraint(
                    lhs.applySubstitution(subs),
                    rhs.applySubstitution(subs),
                    newFreeVars,
                    reason,
                    location);
        }
    }

    class UnitConstraint<B extends MatrixBase> {

        public final Unit<B> lhs;
        public final Unit<B> rhs;
        public String reason;
        public Location location;

        public UnitConstraint(Unit<B> lhs, Unit<B> rhs, String reason, Location location) {
            this.lhs = lhs;
            this.rhs = rhs;
            this.reason = reason;
            this.location = location;
        }
    }

    class NModeConstraint {

        public final TypeObject resultType;
        public final TypeObject tensorType;
        public final Integer dimension;
        public final TypeObject matrixType;
        public String reason;
        public final ApplicationNode node;

        public NModeConstraint(TypeObject resultType, TypeObject tensorType, Integer dimension,
                TypeObject matrixType, ApplicationNode node, String reason) {
            this.resultType = resultType;
            this.tensorType = tensorType;
            this.dimension = dimension;
            this.matrixType = matrixType;
            this.node = node;
            this.reason = reason;
        }

        public Set<Var> typeVars() {
            Set<Var> vars = resultType.typeVars();
            vars.addAll(tensorType.typeVars());
            vars.addAll(matrixType.typeVars());
            return vars;
        }

        public NModeConstraint applySubstitution(Substitution subs) {
            return new NModeConstraint(
                    resultType.applySubstitution(subs),
                    tensorType.applySubstitution(subs),
                    dimension,
                    matrixType.applySubstitution(subs),
                    node,
                    reason);
        }
    }

    public ConstraintSet() {
    }

    public void addConstraint(TypeObject lhs, TypeObject rhs, String text, Location location) {
        boolean lhsVar = lhs instanceof Var;
        boolean rhsVar = rhs instanceof Var;
        if (lhsVar || rhsVar || lhs.getClass().equals(rhs.getClass())) {
            this.equalityConstaints.add(new EqualityConstraint(lhs, rhs, text, location));
        } else {
            throw new PacioliException(location,
                    String.format("Cannot unify %s and %s", lhs.description(), rhs.description()));
        }
    }

    public void addConstraint(TypeObject lhs, TypeObject rhs, String text) {
        this.addConstraint(lhs, rhs, text, null);
    }

    public void addInstanceConstraint(TypeObject lhs, TypeObject rhs, Set<Var> freeVars, String reason,
            Location location) {
        this.instanceConstaints.add(new InstanceConstraint(lhs, rhs, freeVars, reason, location));
    }

    public void addScalarUnitConstraint(Unit<ScalarBase> lhs, Unit<ScalarBase> rhs, String text,
            Location location) {
        this.unitConstaints.add(new UnitConstraint<ScalarBase>(lhs, rhs, text, location));
    }

    public void addVectorUnitConstraint(Unit<VectorBase> lhs, Unit<VectorBase> rhs, String text, Location location) {
        this.vectorUnitConstaints.add(new UnitConstraint<VectorBase>(lhs, rhs, text, location));
    }

    public void addScalarUnitConstraint(Unit<ScalarBase> lhs, Unit<ScalarBase> rhs, String text) {
        this.unitConstaints.add(new UnitConstraint<ScalarBase>(lhs, rhs, text, null));
    }

    public void addVectorUnitConstraint(Unit<VectorBase> lhs, Unit<VectorBase> rhs, String text) {
        this.vectorUnitConstaints.add(new UnitConstraint<VectorBase>(lhs, rhs, text, null));
    }

    public void addConstraints(ConstraintSet other) {
        for (EqualityConstraint constraint : other.equalityConstaints) {
            equalityConstaints.add(constraint);
        }
        for (InstanceConstraint constraint : other.instanceConstaints) {
            instanceConstaints.add(constraint);
        }
        for (UnitConstraint<ScalarBase> constraint : other.unitConstaints) {
            unitConstaints.add(constraint);
        }
        for (UnitConstraint<VectorBase> constraint : other.vectorUnitConstaints) {
            vectorUnitConstaints.add(constraint);
        }
        for (NModeConstraint constraint : other.nModeConstaints) {
            nModeConstaints.add(constraint);
        }
    }

    public void addNModeConstraint(TypeObject resultType, TypeObject tensorType, Integer integer,
            TypeObject matrixType, ApplicationNode node, String text) {
        this.nModeConstaints.add(new NModeConstraint(resultType, tensorType, integer, matrixType, node, text));
    }

    @Override
    public void printPretty(PrintWriter out) {
        for (EqualityConstraint constraint : equalityConstaints) {
            out.format("  %s = %s\n",
                    constraint.lhs.pretty(),
                    constraint.rhs.pretty(),
                    constraint.reason);
        }
        for (InstanceConstraint constraint : instanceConstaints) {
            out.format("  %s <: for %s: %s\n",
                    constraint.lhs.pretty(),
                    joinTexts(", ", new ArrayList<Var>(constraint.freeVars)),
                    constraint.rhs.pretty());
        }
        for (UnitConstraint<ScalarBase> constraint : unitConstaints) {
            out.format("  %s u= %s\n",
                    constraint.lhs.pretty(),
                    constraint.rhs.pretty());
        }
        for (UnitConstraint<VectorBase> constraint : vectorUnitConstaints) {
            out.format("  %s v= %s\n",
                    constraint.lhs.pretty(),
                    constraint.rhs.pretty());
        }
        for (NModeConstraint constraint : nModeConstaints) {
            out.format("  %s = nmode(%s, %s, %s)\n",
                    constraint.resultType.pretty(),
                    constraint.tensorType.pretty(),
                    constraint.dimension,
                    constraint.matrixType.pretty());
        }
    }

    public static String joinTexts(String seperator, List<? extends Printable> printables) {
        List<String> strings = new ArrayList<String>();
        for (Printable printable : printables) {
            strings.add(printable.pretty());
        }
        return String.join(seperator, strings);
    }

    public Substitution solve(Boolean verbose) throws PacioliException {

        DEPTH++;
        int depth = DEPTH - 1;

        List<EqualityConstraint> todoEqs = new ArrayList<EqualityConstraint>(equalityConstaints);
        List<UnitConstraint<ScalarBase>> todoUnits = new ArrayList<>(unitConstaints);
        List<UnitConstraint<VectorBase>> todoVectorUnits = new ArrayList<>(vectorUnitConstaints);
        List<InstanceConstraint> todoInsts = new ArrayList<InstanceConstraint>(instanceConstaints);
        List<NModeConstraint> todoNModes = new ArrayList<NModeConstraint>(nModeConstaints);

        Substitution mgu = new Substitution();

        while (!todoEqs.isEmpty() || !todoInsts.isEmpty() || !todoUnits.isEmpty() || !todoVectorUnits.isEmpty()
                || !todoNModes.isEmpty()) {

            while (!todoEqs.isEmpty()) {

                EqualityConstraint constraint = todoEqs.get(0);
                todoEqs.remove(0);

                TypeObject left = mgu.apply(constraint.lhs);
                TypeObject right = mgu.apply(constraint.rhs);
                try {
                    if (verbose) {
                        Pacioli.log("\n%s%s> Unifying %s and %s\n%s",
                                " ".repeat(depth), depth, left.pretty(), right.pretty(), constraint.reason);
                    }
                    Substitution subs = left.unifyVerbose(right, verbose);
                    mgu = subs.compose(mgu);
                    if (verbose) {
                        Pacioli.log("%s<%s Result=%s", " ".repeat(depth), depth, subs.pretty());
                    }
                } catch (PacioliException ex) {
                    throw new PacioliException(constraint.location == null ? ex.location() : constraint.location,
                            "\n%s:\n\n%s\n =\n%s\n\n%s", constraint.reason,
                            left.unfresh().properIndexSets().pretty(),
                            right.unfresh().properIndexSets().pretty(), ex.getLocalizedMessage());
                }
            }

            while (!todoUnits.isEmpty()) {

                UnitConstraint<ScalarBase> constraint = todoUnits.get(0);
                todoUnits.remove(0);

                try {
                    Unit<ScalarBase> left = mgu.apply(constraint.lhs);
                    Unit<ScalarBase> right = mgu.apply(constraint.rhs);

                    if (verbose) {
                        Pacioli.log("\nUnifying scalar units %s and %s\n%s",
                                left.pretty(), right.pretty(), constraint.reason);
                    }

                    mgu = UnitUnification.unifyUnits(left, right).compose(mgu);
                } catch (PacioliException ex) {
                    throw new PacioliException(constraint.location == null ? ex.location() : constraint.location,
                            "\n" + ex.getLocalizedMessage() + "\n\n" + constraint.reason);
                }
            }

            while (!todoVectorUnits.isEmpty()) {

                UnitConstraint<VectorBase> constraint = todoVectorUnits.get(0);
                todoVectorUnits.remove(0);

                try {
                    Unit<VectorBase> left = mgu.apply(constraint.lhs);
                    Unit<VectorBase> right = mgu.apply(constraint.rhs);

                    if (verbose) {
                        Pacioli.log("\nUnifying vector units %s and %s\n%s",
                                left.pretty(), right.pretty(), constraint.reason);
                    }

                    mgu = UnitUnification.unifyUnits(left, right).compose(mgu);
                } catch (PacioliException ex) {
                    throw new PacioliException(constraint.location == null ? ex.location() : constraint.location,
                            "\n" + ex.getLocalizedMessage() + "\n\n" + constraint.reason);
                }
            }

            while (!todoNModes.isEmpty()) {

                NModeConstraint constraint = todoNModes.get(0);
                todoNModes.remove(0);

                TypeObject result = mgu.apply(constraint.resultType);
                TypeObject tensor = mgu.apply(constraint.tensorType);
                Integer n = constraint.dimension;
                TypeObject matrix = mgu.apply(constraint.matrixType);

                try {
                    if (verbose) {
                        Pacioli.log(
                                "\nUnifying %s and nmode(%s, %s, %s)\n%s",
                                result.pretty(),
                                tensor.pretty(),
                                n,
                                matrix.pretty(),
                                constraint.reason);
                    }

                    // The parameters of nmode
                    MatrixType tensorType;
                    MatrixType matrixType;
                    ApplicationNode node = constraint.node;

                    // Try to get the type of the tensor parameter
                    try {
                        tensorType = (MatrixType) tensor;
                    } catch (Exception ex) {
                        throw new PacioliException(node.location(),
                                "First argument of nmode must have a valid matrix type: %s",
                                ex.getMessage());
                    }

                    // Try to get the type of the matrix parameter
                    try {
                        matrixType = (MatrixType) matrix;
                    } catch (Exception ex) {
                        throw new PacioliException(node.arguments.get(2).location(),
                                "Third argument of nmode must be a valid matrix type");
                    }

                    // Determine the shape of the row dimension
                    List<Integer> shape = new ArrayList<Integer>();
                    for (int i = 0; i < tensorType.rowDimension().width(); i++) {
                        Optional<IndexSetDefinition> def = tensorType.rowDimension().nthIndexSetInfo(i).definition();
                        if (def.isPresent()) {
                            shape.add(def.get().items().size());
                        } else {
                            new PacioliException(node.arguments.get(0).location(),
                                    "Index set %s has no known size", i);
                        }
                    }

                    // Remember the shape for the code generators
                    node.nmodeShape = shape;

                    // Call MatrixType nmode on the found types and require that the
                    // result equals the outcome
                    // String message = String.format("During inference %s\nthe inferred type must
                    // follow the nmode rules",
                    // node.sourceDescription());

                    if (verbose) {
                        Pacioli.log("\nUnifying %s and %s\n%s",
                                result.pretty(),
                                tensorType.nmode(n, matrixType).pretty(),
                                constraint.reason);
                    }

                    // typing.addConstraint(tensorType.nmode(n, matrixType), resultType, message);
                    Substitution subs = result.unifyVerbose(tensorType.nmode(n, matrixType), verbose);
                    // Substitution subs = result.unify(tensor);

                    mgu = subs.compose(mgu);
                    if (verbose) {
                        Pacioli.log("Result=\n%s", subs.pretty());
                    }
                } catch (PacioliException ex) {
                    throw new PacioliException("\n%s:\n\n%s\n =\nnmode(%s, %s, %s) \n\n%s", constraint.reason,
                            result.unfresh().properIndexSets().pretty(),
                            tensor.unfresh().properIndexSets().pretty(),
                            n,
                            matrix.unfresh().properIndexSets().pretty(),
                            ex.getLocalizedMessage());
                }
            }

            if (0 < todoInsts.size()) {

                Set<Var> active = new HashSet<Var>();

                for (InstanceConstraint con : todoInsts) {
                    InstanceConstraint constraint = con.applySubstitution(mgu); // (InstanceConstraint) mgu.apply(con);
                    active.addAll(constraint.lhs.typeVars());
                    HashSet<Var> copy = new HashSet<Var>(constraint.rhs.typeVars());
                    copy.retainAll(constraint.freeVars);
                    active.addAll(copy);
                }

                // if (verbose) {
                // Pacioli.logln3("\nactive vars");
                // for (Var var: active) {
                // Pacioli.log3(", %s", var.pretty());
                // }
                // }

                Integer chosenConstraint = null;
                InstanceConstraint constraint = null;

                int i = 0;
                while (i < todoInsts.size() && chosenConstraint == null) {

                    constraint = (InstanceConstraint) todoInsts.get(i).applySubstitution(mgu); // mgu.apply(todoInsts.get(i));

                    // if (verbose) {
                    // Pacioli.logln3("constraint (k=%s, todoIns=%s) %s <: %s",
                    // i,
                    // todoInsts.size(),
                    // constraint.lhs.pretty(),
                    // constraint.rhs.pretty());
                    // Pacioli.logln3("right vars");
                    // }
                    Set<Var> leftVars = constraint.rhs.typeVars();
                    Boolean appli = true;
                    for (Var var : leftVars) {
                        Boolean constrainApp = constraint.freeVars.contains(var) || !active.contains(var);
                        // if (verbose) {
                        // Pacioli.log3(", %s, infree=%s, inactive=%s, applic=%s", var.pretty(),
                        // constraint.freeVars.contains(var),
                        // active.contains(var),
                        // constrainApp);
                        // }
                        appli = appli && constrainApp;
                    }

                    if (appli) {
                        chosenConstraint = i;
                    }

                    // if (verbose) {
                    // Pacioli.logln3("Free vars");
                    // for (Var var: constraint.freeVars) {
                    // Pacioli.log3(", %s", var.pretty());
                    //
                    // }
                    // }

                    i++;
                }
                assert (chosenConstraint instanceof Integer);
                assert (constraint instanceof InstanceConstraint);

                todoInsts.remove((int) chosenConstraint);

                if (verbose) {
                    Pacioli.log("\nInstance unifying %s and %s\n%s",
                            constraint.lhs.pretty(), constraint.rhs.pretty(), constraint.reason);
                }

                TypeObject left = constraint.lhs;
                TypeObject right = constraint.rhs.generalize(constraint.freeVars).instantiate();

                // if (verbose) {
                // Pacioli.logln3("\nUnifying generalized: %s and %s\n%s", left.pretty(),
                // right.pretty(), constraint.reason);
                // }

                try {
                    Substitution subs = left.unifyVerbose(right, verbose);
                    mgu = subs.compose(mgu);
                    if (verbose) {
                        Pacioli.log("Result=\n%s", subs.pretty());
                    }
                } catch (PacioliException ex) {
                    throw new PacioliException(constraint.location == null ? ex.location() : constraint.location,
                            "\n%s:\n\n%s\n =\n%s\n\n%s", constraint.reason,
                            left.unfresh().properIndexSets().pretty(),
                            right.unfresh().properIndexSets().pretty(), ex.getLocalizedMessage());
                }
            }
        }

        DEPTH--;

        return mgu;
    }
}
