import {
  First_Implies_Second,
  type Logical_ImpliesProposition,
  Logical_Not,
  type Logical_NotProposition,
  type LogicalProposition,
  rules_of_inference,
} from "#kernel";

import { Contraposition } from "../contraposition/theorem_contraposition";
import { ContrapositionOfImplication } from "../contraposition_of_implication/theorem_contraposition_of_implication";
import {
  DoubleNegationElimination,
  DoubleNegationIntroduction,
} from "../double_negation/theorem_double_negation";
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism";
import type { Logical_AndProposition } from "../logical_and/definition_logical_and";
import {
  Logical_Or,
  type Logical_OrProposition,
} from "../logical_or/definition_logical_or";
import {
  Prefixing,
  Suffixing,
} from "../prefixing_and_suffixing/theorem_prefixing_and_suffixing";

// ~(P && Q) -> (~P || ~Q)
export const DeMorganAndToOrForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_NotProposition<Logical_AndProposition<P, Q>>,
  Logical_OrProposition<Logical_NotProposition<P>, Logical_NotProposition<Q>>
> => {
  const notP = Logical_Not(P);
  const notQ = Logical_Not(Q);
  const implication = First_Implies_Second(P, notQ);
  const doubleNegationElimination = DoubleNegationElimination(implication);
  const implicationToQImpliesNotP = Contraposition(P, Q);
  const doubleNotQImpliesQ = DoubleNegationElimination(Q);
  const suffixing = Suffixing(Logical_Not(Logical_Not(Q)), Q, notP);
  const doubleNotQToNotP = rules_of_inference.modus_ponens(
    suffixing,
    doubleNotQImpliesQ,
  );
  const implicationToOr = HypotheticalSyllogism(
    implicationToQImpliesNotP,
    doubleNotQToNotP,
  );

  return HypotheticalSyllogism(doubleNegationElimination, implicationToOr);
};

// (~P || ~Q) -> ~(P && Q)
export const DeMorganAndToOrReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_OrProposition<Logical_NotProposition<P>, Logical_NotProposition<Q>>,
  Logical_NotProposition<Logical_AndProposition<P, Q>>
> => {
  const notP = Logical_Not(P);
  const notQ = Logical_Not(Q);
  const implication = First_Implies_Second(P, notQ);
  const doubleNegationIntroduction = DoubleNegationIntroduction(Q);
  const suffixing = Suffixing(Q, Logical_Not(Logical_Not(Q)), notP);
  const orToQImpliesNotP = rules_of_inference.modus_ponens(
    suffixing,
    doubleNegationIntroduction,
  );
  const qImpliesNotPToImplication = Contraposition(Q, P);
  const orToImplication = HypotheticalSyllogism(
    orToQImpliesNotP,
    qImpliesNotPToImplication,
  );
  const implicationToNotAnd = DoubleNegationIntroduction(implication);

  return HypotheticalSyllogism(orToImplication, implicationToNotAnd);
};

// ~(P || Q) -> (~P && ~Q)
export const DeMorganOrToAndForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_NotProposition<Logical_OrProposition<P, Q>>,
  Logical_AndProposition<Logical_NotProposition<P>, Logical_NotProposition<Q>>
> => {
  const notP = Logical_Not(P);
  const notQ = Logical_Not(Q);
  const or = Logical_Or(P, Q);
  const andInnerImplication = First_Implies_Second(notP, Logical_Not(notQ));
  const andInnerToNotQImpliesNotNotP = Contraposition(notP, notQ);
  const doubleNegationElimination = DoubleNegationElimination(P);
  const prefixing = Prefixing(notQ, Logical_Not(notP), P);
  const notQImpliesNotNotPToNotQImpliesP = rules_of_inference.modus_ponens(
    prefixing,
    doubleNegationElimination,
  );
  const andInnerToOr = HypotheticalSyllogism(
    andInnerToNotQImpliesNotNotP,
    notQImpliesNotNotPToNotQImpliesP,
  );
  const notOrToNotAnd = ContrapositionOfImplication(andInnerImplication, or);

  return rules_of_inference.modus_ponens(notOrToNotAnd, andInnerToOr);
};

// (~P && ~Q) -> ~(P || Q)
export const DeMorganOrToAndReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_AndProposition<Logical_NotProposition<P>, Logical_NotProposition<Q>>,
  Logical_NotProposition<Logical_OrProposition<P, Q>>
> => {
  const notP = Logical_Not(P);
  const notQ = Logical_Not(Q);
  const orInnerImplication = First_Implies_Second(notQ, P);
  const andInnerImplication = First_Implies_Second(notP, Logical_Not(notQ));
  const orToAndInnerImplication = ContrapositionOfImplication(notQ, P);
  const andToNotOr = ContrapositionOfImplication(
    orInnerImplication,
    andInnerImplication,
  );

  return rules_of_inference.modus_ponens(andToNotOr, orToAndInnerImplication);
};
