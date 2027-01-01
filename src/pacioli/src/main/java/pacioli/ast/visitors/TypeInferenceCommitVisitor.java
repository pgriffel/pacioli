/*
 * Copyright 2027 Paul Griffioen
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

import pacioli.ast.Traversal;
import pacioli.ast.expression.ComprehensionNode;
import pacioli.ast.expression.ForNode;
import pacioli.ast.expression.ForTupleNode;
import pacioli.ast.expression.LambdaNode;
import pacioli.ast.expression.LetBindingNode;
import pacioli.ast.expression.LetFunctionBindingNode;
import pacioli.ast.expression.LetNode;
import pacioli.ast.expression.LetTupleBindingNode;
import pacioli.ast.expression.StatementNode;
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
public class TypeInferenceCommitVisitor implements Traversal {

    private final Substitution substitution;

    public TypeInferenceCommitVisitor(Substitution substitution) {
        this.substitution = substitution;
    }

    private void commit(ValueInfo info) {
        TypeObject updatedType = info.inferredType().applySubstitution(substitution).properIndexSets();

        info.replaceInferredType(updatedType);
    }

    @Override
    public void traverse(LetNode node) {
        if (node.isResolved()) {
            if (node.binding instanceof LetBindingNode letBinding) {
                commit(node.valueTable().lookup(letBinding.var));
            } else if (node.binding instanceof LetTupleBindingNode letTupleBinding) {
                for (var var : letTupleBinding.vars) {
                    commit(node.valueTable().lookup(var.name()));
                }
            } else if (node.binding instanceof LetFunctionBindingNode letFunctionBinding) {
                commit(node.valueTable().lookup(letFunctionBinding.name.name()));
                if (letFunctionBinding.isResolved()) {
                    for (var arg : letFunctionBinding.args) {
                        commit(letFunctionBinding.valueTable().lookup(arg.name()));
                    }
                }
            }
        }
        Traversal.super.traverse(node);
    }

    @Override
    public void traverse(LambdaNode node) {
        SymbolTable<ValueInfo> table = node.valueTable();

        for (String arg : node.arguments) {
            commit(table.lookup(arg));
        }

        Traversal.super.traverse(node);
    }

    @Override
    public void traverse(ForNode node) {
        if (node.isResolved()) {
            commit(node.valueTable().lookup(node.var.name()));
        }

        Traversal.super.traverse(node);
    }

    @Override
    public void traverse(ForTupleNode node) {
        if (node.isResolved()) {
            for (var var : node.vars) {
                commit(node.valueTable().lookup(var.name()));
            }
        }
        Traversal.super.traverse(node);
    }

    @Override
    public void traverse(ComprehensionNode node) {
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
        Traversal.super.traverse(node);
    }

    @Override
    public void traverse(StatementNode node) {
        for (var info : node.valueTable().localInfos()) {
            commit(info);
        }
        for (var info : node.shadowed.localInfos()) {
            commit(info);
        }
        commit(node.getResultInfo());
        Traversal.super.traverse(node);
    }
}
