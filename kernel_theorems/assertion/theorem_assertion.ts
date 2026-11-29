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
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism.ts";
import { AImpliesA } from "../theorem_a_implies_a/theorem_a_implies_a.ts";

// P -> ((P -> ~Q) -> ~Q)
export const Assertion = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  P,
  Logical_ImpliesProposition<
    Logical_ImpliesProposition<P, Logical_NotProposition<Q>>,
    Logical_NotProposition<Q>
  >
> => {
  const PImpliesNotQ = First_Implies_Second(P, Logical_Not(Q)); // P -> ~Q
  const PImpliesNotQIdentity = AImpliesA(PImpliesNotQ);
  const a2 = p2_axioms.Axiom2(PImpliesNotQ, P, Logical_Not(Q));
  const mpOnAbove = rules_of_inference.modus_ponens(a2, PImpliesNotQIdentity);
  const a1 = p2_axioms.Axiom1(P, PImpliesNotQ); // P -> ((P -> ~Q) -> P)
  const result = HypotheticalSyllogism(a1, mpOnAbove); // P -> ((P -> ~Q) -> ~Q)

  return result;
};
