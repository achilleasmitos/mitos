import { p2_axioms } from "../../kernel/axioms.ts";
import type {
  Logical_ImpliesProposition,
  Logical_NotProposition,
  LogicalProposition,
} from "../../kernel/definitions.ts";
import { Logical_Not } from "../../kernel/proposition_operators.ts";
import { rules_of_inference } from "../../kernel/rules_of_inference.ts";
import { DoubleNegationElimination } from "../double_negation/theorem_double_negation.ts";
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism.ts";
import { Suffixing } from "../prefixing_and_suffixing/theorem_prefixing_and_suffixing.ts";

// (P -> ~Q) -> (Q -> ~P)
export const Contraposition = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<P, Logical_NotProposition<Q>>,
  Logical_ImpliesProposition<Q, Logical_NotProposition<P>>
> => {
  const notNotP = Logical_Not(Logical_Not(P)); // ~~P
  const notNotPImpliesP = DoubleNegationElimination(P); // ~~P -> P
  const suffixing = Suffixing(notNotP, P, Logical_Not(Q));
  const mpOnTheLastTwo = rules_of_inference.modus_ponens(
    suffixing,
    notNotPImpliesP,
  ); // (P -> ~Q) -> (~~P -> ~Q)
  const flipTheMp = p2_axioms.Axiom3(Logical_Not(P), Q); // (~~P -> ~Q) -> (Q -> ~P)
  const result = HypotheticalSyllogism(mpOnTheLastTwo, flipTheMp); // (P -> ~Q) -> (Q -> ~P)

  return result;
};
