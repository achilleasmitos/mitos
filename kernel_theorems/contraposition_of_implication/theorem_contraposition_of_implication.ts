import type {
  Logical_ImpliesProposition,
  Logical_NotProposition,
  LogicalProposition,
} from "../../kernel/definitions.ts";
import { Logical_Not } from "../../kernel/proposition_operators.ts";
import { rules_of_inference } from "../../kernel/rules_of_inference.ts";
import { DoubleNegationIntroduction } from "../double_negation/theorem_double_negation.ts";
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism.ts";
import { Contraposition } from "../contraposition/theorem_contraposition.ts";
import { Prefixing } from "../prefixing_and_suffixing/theorem_prefixing_and_suffixing.ts";

// (P -> Q) -> (~Q -> ~P)
export const ContrapositionOfImplication = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<P, Q>,
  Logical_ImpliesProposition<
    Logical_NotProposition<Q>,
    Logical_NotProposition<P>
  >
> => {
  const notQ = Logical_Not(Q);
  const qImpliesDoubleNegation = DoubleNegationIntroduction(Q);
  const pImpliesDoubleNegation = rules_of_inference.modus_ponens(
    Prefixing(P, Q, Logical_Not(notQ)),
    qImpliesDoubleNegation,
  );
  const contraposition = Contraposition(P, notQ);
  const result = HypotheticalSyllogism(pImpliesDoubleNegation, contraposition);

  return result;
};
