import type {
  LogicalProposition,
  Logical_ImpliesProposition,
  Logical_NotProposition,
} from "./definitions.ts";
import { First_Implies_Second, Logical_Not } from "./proposition_operators.ts";

// P → (Q → P)
const Axiom1 = <P extends LogicalProposition, Q extends LogicalProposition>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<P, Logical_ImpliesProposition<Q, P>> => {
  const QImpliesP = First_Implies_Second(Q, P);
  const PImplies_QImpliesP_ = First_Implies_Second(P, QImpliesP);
  PImplies_QImpliesP_.setValue(true);

  return PImplies_QImpliesP_;
};

// (P → (Q → R)) → ((P → Q) → (P → R))
const Axiom2 = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<P, Logical_ImpliesProposition<Q, R>>,
  Logical_ImpliesProposition<
    Logical_ImpliesProposition<P, Q>,
    Logical_ImpliesProposition<P, R>
  >
> => {
  const QImpliesR = First_Implies_Second(Q, R);
  const PImplies_QImpliesR_ = First_Implies_Second(P, QImpliesR);
  const PImpliesQ = First_Implies_Second(P, Q);
  const PImpliesR = First_Implies_Second(P, R);
  const _PImpliesQ_Implies_PImpliesR_ = First_Implies_Second(
    PImpliesQ,
    PImpliesR,
  );
  const result = First_Implies_Second(
    PImplies_QImpliesR_,
    _PImpliesQ_Implies_PImpliesR_,
  );
  result.setValue(true);

  return result;
};

// (¬P → ¬Q) → (Q → P)
const Axiom3 = <P extends LogicalProposition, Q extends LogicalProposition>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<
    Logical_NotProposition<P>,
    Logical_NotProposition<Q>
  >,
  Logical_ImpliesProposition<Q, P>
> => {
  const NotP = Logical_Not(P);
  const NotQ = Logical_Not(Q);
  const NotPImpliesNotQ = First_Implies_Second(NotP, NotQ);
  const QImpliesP = First_Implies_Second(Q, P);
  const result = First_Implies_Second(NotPImpliesNotQ, QImpliesP);
  result.setValue(true);

  return result;
};

export const p2_axioms = {
  Axiom1,
  Axiom2,
  Axiom3,
};
