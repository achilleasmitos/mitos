import { p2_axioms } from "../../kernel/axioms.ts";
import type {
  Logical_ImpliesProposition,
  LogicalProposition,
} from "../../kernel/definitions.ts";
import { First_Implies_Second } from "../../kernel/proposition_operators.ts";
import { rules_of_inference } from "../../kernel/rules_of_inference.ts";
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism.ts";

// (Q -> R) -> ((P -> Q) -> (P -> R))
export const Prefixing = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<Q, R>,
  Logical_ImpliesProposition<
    Logical_ImpliesProposition<P, Q>,
    Logical_ImpliesProposition<P, R>
  >
> => {
  const QImpliesR = First_Implies_Second(Q, R);
  const QImpliesR_ImpliesPImpliesQImpliesR = p2_axioms.Axiom1(QImpliesR, P); // (Q -> R) -> (P -> (Q -> R))
  const secondLegOfAboveImpliesSecondLegOfResult = p2_axioms.Axiom2(P, Q, R);
  const result = HypotheticalSyllogism(
    QImpliesR_ImpliesPImpliesQImpliesR,
    secondLegOfAboveImpliesSecondLegOfResult,
  ); // (Q -> R) -> ((P -> Q) -> (P -> R))

  return result;
};

// (P -> Q) -> ((Q -> R) -> (P -> R))
export const Suffixing = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<P, Q>,
  Logical_ImpliesProposition<
    Logical_ImpliesProposition<Q, R>,
    Logical_ImpliesProposition<P, R>
  >
> => {
  const prefixing = Prefixing(P, Q, R); // (Q -> R) -> ((P -> Q) -> (P -> R))
  const QImpliesR = First_Implies_Second(Q, R);
  const PImpliesQ = First_Implies_Second(P, Q);
  const PImpliesR = First_Implies_Second(P, R);
  const a2 = p2_axioms.Axiom2(QImpliesR, PImpliesQ, PImpliesR);
  const mpOnPrefixingAndA2 = rules_of_inference.modus_ponens(a2, prefixing);
  const a1 = p2_axioms.Axiom1(PImpliesQ, QImpliesR); // (P -> Q) -> ((Q -> R) -> (P -> Q))
  const result = HypotheticalSyllogism(a1, mpOnPrefixingAndA2); // (P -> Q) -> ((Q -> R) -> (P -> R))

  return result;
};
