import { p2_axioms } from "../../kernel/axioms.ts";
import type {
  Logical_ImpliesProposition,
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
import {
  Logical_Or,
  type Logical_OrProposition,
} from "./definition_logical_or.ts";
import { Contraposition } from "../contraposition/theorem_contraposition.ts";
import { Prefixing } from "../prefixing_and_suffixing/theorem_prefixing_and_suffixing.ts";
import { LogicalAndIntroduction } from "../logical_and/theorem_logical_and_properties.ts";
import { ContrapositionOfImplication } from "../contraposition_of_implication/theorem_contraposition_of_implication.ts";
import { LiftImplicationUnderContext } from "../lift_implication_under_context/theorem_lift_implication_under_context.ts";

// Reminder: P || Q := ~Q -> P

// P -> (~Q -> P)
// i.e. P -> Logical_Or(P,Q)
export const LogicalOrLeftIntroduction = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<P, Logical_OrProposition<P, Q>> => {
  const result = p2_axioms.Axiom1(P, Logical_Not(Q));

  return result;
};

// Q -> (~Q -> P)
// i.e. Q -> Logical_Or(P,Q)
export const LogicalOrRightIntroduction = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<Q, Logical_OrProposition<P, Q>> => {
  const QImpliesDoubleNegation = DoubleNegationIntroduction(Q);
  const doubleNegationImpliesLogicalOr = EFQ(Logical_Not(Q), P);
  const result = HypotheticalSyllogism(
    QImpliesDoubleNegation,
    doubleNegationImpliesLogicalOr,
  );

  return result;
};

// (P -> R) -> ((Q -> R) -> ((~Q -> P) -> R))
// i.e. if P->R and if Q->R then Logical_Or(P,Q)->R
export const LogicalOrElimination = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<P, R>,
  Logical_ImpliesProposition<
    Logical_ImpliesProposition<Q, R>,
    Logical_ImpliesProposition<Logical_OrProposition<P, Q>, R>
  >
> => {
  const logicalOr = Logical_Or(P, Q);
  const notP = Logical_Not(P);
  const notQ = Logical_Not(Q);
  const notR = Logical_Not(R);
  const notLogicalOr = Logical_Not(logicalOr);
  const notQImpliesNotNotP = First_Implies_Second(notQ, Logical_Not(notP));
  const notQAndNotP = Logical_Not(notQImpliesNotNotP);

  const pImpliesDoubleNegation = DoubleNegationIntroduction(P);
  const notQImpliesP = First_Implies_Second(notQ, P);
  const notQImpliesNotNotPFromNotQImpliesP = rules_of_inference.modus_ponens(
    Prefixing(notQ, P, Logical_Not(notP)),
    pImpliesDoubleNegation,
  );
  const doubleNegationOfNotQImpliesNotNotP =
    DoubleNegationIntroduction(notQImpliesNotNotP);
  const notQImpliesPImpliesDoubleNegationOfNotQImpliesNotNotP =
    HypotheticalSyllogism(
      notQImpliesNotNotPFromNotQImpliesP,
      doubleNegationOfNotQImpliesNotNotP,
    );
  const notQImplicationContraposition = Contraposition(
    notQImpliesP,
    Logical_Not(notQImpliesNotNotP),
  );
  const notQAndNotPImpliesNotQImpliesNotP = rules_of_inference.modus_ponens(
    notQImplicationContraposition,
    notQImpliesPImpliesDoubleNegationOfNotQImpliesNotNotP,
  );

  const andIntroduction = LogicalAndIntroduction(notQ, notP);
  const notPImplicationLift = rules_of_inference.modus_ponens(
    Prefixing(notP, notQAndNotP, Logical_Not(notQImpliesP)),
    notQAndNotPImpliesNotQImpliesNotP,
  );
  const baseNotQImpliesNotPImpliesNotLogicalOr =
    rules_of_inference.modus_ponens(
      Prefixing(
        notQ,
        First_Implies_Second(notP, notQAndNotP),
        First_Implies_Second(notP, Logical_Not(notQImpliesP)),
      ),
      notPImplicationLift,
    );
  const notQImpliesNotPImpliesNotLogicalOrResult =
    rules_of_inference.modus_ponens(
      baseNotQImpliesNotPImpliesNotLogicalOr,
      andIntroduction,
    );

  const notRImpliesNotQ = ContrapositionOfImplication(Q, R);
  const notRImpliesNotP = ContrapositionOfImplication(P, R);
  const underNotR = rules_of_inference.modus_ponens(
    LiftImplicationUnderContext(
      notR,
      notQImpliesNotPImpliesNotLogicalOrResult,
    ),
    notQImpliesNotPImpliesNotLogicalOrResult,
  );
  const underQImpliesR = rules_of_inference.modus_ponens(
    LiftImplicationUnderContext(First_Implies_Second(Q, R), underNotR),
    underNotR,
  );

  const pImpliesRImpliesQImpliesRImpliesNotRImpliesNotQ =
    rules_of_inference.modus_ponens(
      p2_axioms.Axiom1(notRImpliesNotQ, First_Implies_Second(P, R)),
      notRImpliesNotQ,
    );
  const pImpliesRImpliesQImpliesNotRImpliesNotP = HypotheticalSyllogism(
    notRImpliesNotP,
    p2_axioms.Axiom1(
      First_Implies_Second(notR, notP),
      First_Implies_Second(Q, R),
    ),
  );
  const underPImpliesR = rules_of_inference.modus_ponens(
    LiftImplicationUnderContext(First_Implies_Second(P, R), underQImpliesR),
    underQImpliesR,
  );
  const notRImpliesNotLogicalOr = rules_of_inference.modus_ponens(
    rules_of_inference.modus_ponens(
      underPImpliesR,
      pImpliesRImpliesQImpliesRImpliesNotRImpliesNotQ,
    ),
    pImpliesRImpliesQImpliesNotRImpliesNotP,
  );

  const logicalOrImpliesR = p2_axioms.Axiom3(R, logicalOr);
  const qPremiseLift = rules_of_inference.modus_ponens(
    Prefixing(
      First_Implies_Second(Q, R),
      First_Implies_Second(notR, notLogicalOr),
      First_Implies_Second(logicalOr, R),
    ),
    logicalOrImpliesR,
  );
  const pPremiseLift = rules_of_inference.modus_ponens(
    Prefixing(
      First_Implies_Second(P, R),
      First_Implies_Second(
        First_Implies_Second(Q, R),
        First_Implies_Second(notR, notLogicalOr),
      ),
      First_Implies_Second(
        First_Implies_Second(Q, R),
        First_Implies_Second(logicalOr, R),
      ),
    ),
    qPremiseLift,
  );
  const result = rules_of_inference.modus_ponens(
    pPremiseLift,
    notRImpliesNotLogicalOr,
  );

  return result;
};
