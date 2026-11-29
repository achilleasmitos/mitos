import { p2_axioms } from "../../kernel/axioms.ts";
import type {
  Logical_ImpliesProposition,
  Logical_NotProposition,
  LogicalProposition,
} from "../../kernel/definitions.ts";
import {
  First_Implies_Second,
  Logical_Not,
} from "../../kernel/proposition_operators.ts";
import { rules_of_inference } from "../../kernel/rules_of_inference.ts";
import { DoubleNegationIntroduction } from "../double_negation/theorem_double_negation.ts";
import { EFQ } from "../ex_falso_quodlibet/theorem_ex_falso_quodlibet.ts";
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism.ts";

// ~(P -> ~Q) -> P
export const LogicalAndLeftElimination = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_NotProposition<
    Logical_ImpliesProposition<P, Logical_NotProposition<Q>>
  >,
  P
> => {
  const notPImplies_PImpliesNotQ = EFQ(P, Logical_Not(Q)); // ~P -> (P -> ~Q)
  const pImpliesNotQ = First_Implies_Second(P, Logical_Not(Q)); // P -> ~Q
  const doubleEliminationOnAbove = DoubleNegationIntroduction(pImpliesNotQ); // (P -> ~Q) -> ~~(P -> ~Q)
  const notPImpliesNotNot_PImpliesNotQ = HypotheticalSyllogism(
    notPImplies_PImpliesNotQ,
    doubleEliminationOnAbove,
  ); // ~P -> ~~(P -> ~Q)
  const not_PImpliesNotQ = Logical_Not(pImpliesNotQ); // ~(P -> ~Q)
  const a3 = p2_axioms.Axiom3(P, not_PImpliesNotQ);
  const result = rules_of_inference.modus_ponens(
    a3,
    notPImpliesNotNot_PImpliesNotQ,
  ); // ~(P -> ~Q) -> P

  return result;
};

// ~(P -> ~Q) -> Q
export const LogicalAndRightElimination = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_NotProposition<
    Logical_ImpliesProposition<P, Logical_NotProposition<Q>>
  >,
  Q
> => {
  const notQImplies_PImpliesNotQ = p2_axioms.Axiom1(Logical_Not(Q), P); // ~Q -> (P -> ~Q)
  const pImpliesNotQ = First_Implies_Second(P, Logical_Not(Q)); // P -> ~Q
  const doubleNegationOnAbove = DoubleNegationIntroduction(pImpliesNotQ); // (P -> ~Q) -> ~~(P -> ~Q)
  const notQImpliesNotNot_PImpliesNotQ = HypotheticalSyllogism(
    notQImplies_PImpliesNotQ,
    doubleNegationOnAbove,
  ); // ~Q -> ~~(P -> ~Q)
  const not_PImpliesNotQ = Logical_Not(pImpliesNotQ); // ~(P -> ~Q)
  const a3 = p2_axioms.Axiom3(Q, not_PImpliesNotQ);
  const result = rules_of_inference.modus_ponens(
    a3,
    notQImpliesNotNot_PImpliesNotQ,
  ); // ~(P -> ~Q) -> Q

  return result;
};
