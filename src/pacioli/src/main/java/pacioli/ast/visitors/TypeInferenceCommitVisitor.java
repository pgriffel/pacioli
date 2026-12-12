/*
* Copyright 2026 Paul Griffioen
*
* Permission is hereby granted, free of charge, to any person obtaining a
copy
* of this software and associated documentation files (the "Software"), to
deal
* in the Software without restriction, including without limitation the
rights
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
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE
* SOFTWARE.
*/

package pacioli.ast.visitors;

import pacioli.ast.IdentityVisitor;
import pacioli.ast.expression.ForNode;
import pacioli.ast.expression.ForTupleNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetBindingNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.StatementNode;
import pacioli.ast.sugar.LetFunctionBindingNode;
import pacioli.ast.sugar.LetTupleBindingNode;
import pacioli.compiler.PacioliException;
import pacioli.ast.sugar.ComprehensionNode;
import pacioli.symboltable.SymbolTable;
import pacioli.symboltable.info.ValueInfo;
import pacioli.types.Substitution;
import pacioli.types.type.TypeObject;

/**
 * Applies a substitution to the types of all local identifiers in an AST.
 * 
 * Is used during type inference to update the types of all local variables.
 * Initially each local variable's type is set to some type variables with
 * the proper constraint. After solving the constraints, this visitor replaces
 * the type variable with the solved type.
 */
public class TypeInferenceCommitVisitor extends IdentityVisitor {

    private final Substitution substitution;

    public TypeInferenceCommitVisitor(Substitution substitution) {
        this.substitution = substitution;
    }

    private void commit(ValueInfo info) {
        // if (info.inferredType().isEmpty()) {
        // throw new PacioliException(info.location(), "no type");
        // }
        // assert (!info.isGlobal());
        // Filter the global variables. They should not be in the local tables?!
        if (info == null || info.inferredType().isEmpty() || info.isGlobal()) {
            return;
        }
        TypeObject updatedType = info.inferredType().get().applySubstitution(substitution).properIndexSets();
        info.replaceInferredType(updatedType);
    }

    @Override
    public void visit(LetNode node) {
        if (node.table != null) {
            if (node.binding instanceof LetBindingNode letBinding) {
                commit(node.table.values().lookup(letBinding.var));
            } else if (node.binding instanceof LetTupleBindingNode letTupleBinding) {
                for (var var : letTupleBinding.vars) {
                    commit(node.table.values().lookup(var.name()));
                }
            } else if (node.binding instanceof LetFunctionBindingNode letFunctionBinding) {
                commit(node.table.values().lookup(letFunctionBinding.name.name()));
                if (letFunctionBinding.table != null) {
                    for (var arg : letFunctionBinding.args) {
                        commit(letFunctionBinding.table.lookup(arg.name()));
                    }
                }
            }
        }
        super.visit(node);
    }

    @Override
    public void visit(LambdaNode node) {
        SymbolTable<ValueInfo> table = node.getTable();

        for (String arg : node.arguments) {
            // if (node.table.lookup(arg).inferredType().isEmpty()) {
            // throw new PacioliException(node.location(), "no type for " + arg);
            // }
            commit(table.lookup(arg));
        }

        super.visit(node);
    }

    @Override
    public void visit(ForNode node) {

        if (node.table != null && node.var != null) {
            // if (node.table.values().lookup(node.var.name()).inferredType().isEmpty()) {
            // throw new
            // PacioliException(node.table.values().lookup(node.var.name()).location(), "no
            // type");
            // }
            // commit(node.table.values().lookup(node.var.name()));
            commit(node.table.lookup(node.var.name()));
        }
        super.visit(node);
    }

    @Override
    public void visit(ForTupleNode node) {
        if (node.table != null) {
            for (var var : node.vars) {
                commit(node.table.lookup(var.name()));
            }
        }
        super.visit(node);
    }

    @Override
    public void visit(ComprehensionNode node) {
        for (var clause : node.clauses) {
            if (clause instanceof ComprehensionNode.GeneratorClause generator) {
                commit(generator.id.info());
            } else if (clause instanceof ComprehensionNode.TupleGeneratorClause generator) {
                for (var id : generator.ids) {
                    commit(id.info());
                }
            } else if (clause instanceof ComprehensionNode.AssignmentClause assignment) {
                commit(assignment.id.info());
            } else if (clause instanceof ComprehensionNode.TupleAssignmentClause assignment) {
                for (var id : assignment.ids) {
                    commit(id.info());
                }
            }
        }
        super.visit(node);
    }

    @Override
    public void visit(StatementNode node) {
        for (var info : node.table.localInfos()) {
            commit(info);
        }
        for (var info : node.shadowed.localInfos()) {
            commit(info);
        }
        commit(node.resultInfo);
        super.visit(node);
    }
}
