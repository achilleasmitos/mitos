//#region Proposition Definitions
export type PropositionBase = {
  value: () => boolean | undefined;
  displayName: () => string;
  setValue: (value: boolean | undefined) => void;
};

export interface Logical_SimpleProposition extends PropositionBase {
  readonly _kind: "simple";
}

export interface Logical_NotProposition<
  P extends LogicalProposition = LogicalProposition,
> extends PropositionBase {
  readonly _kind: "not";
  first: P;
}

export interface Logical_ImpliesProposition<
  P extends LogicalProposition = LogicalProposition,
  Q extends LogicalProposition = LogicalProposition,
> extends PropositionBase {
  readonly _kind: "implies";
  first: P;
  second: Q;
}

export type LogicalProposition =
  | Logical_SimpleProposition
  | Logical_NotProposition
  | Logical_ImpliesProposition;
//#endregion Proposition Definitions

//#region Proposition Helpers
export const PropositionsEqual = (
  A: LogicalProposition,
  B: LogicalProposition,
): boolean => {
  if (A._kind !== B._kind) {
    return false;
  }

  switch (A._kind) {
    case "simple":
      return A === B;
    case "not":
      return PropositionsEqual(A.first, (B as Logical_NotProposition).first);
    case "implies":
      return (
        PropositionsEqual(A.first, (B as Logical_ImpliesProposition).first) &&
        PropositionsEqual(A.second, (B as Logical_ImpliesProposition).second)
      );
  }
};

export const createSimpleProposition = (
  initialValue: boolean | undefined,
  name: string,
): Logical_SimpleProposition => {
  let currentValue = initialValue;

  return {
    _kind: "simple",
    value: () => currentValue,
    displayName: () => name,
    setValue: (value) => {
      currentValue = value;
    },
  };
};
//#endregion Proposition Helpers

//#region Proposition Operators
export const Logical_Not = <P extends LogicalProposition>(
  P: P,
): Logical_NotProposition<P> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
    _kind: "not",
    value: () => {
      if (isOverridden) {
        return override;
      }

      const value = P.value();
      return value === undefined ? undefined : !value;
    },
    displayName: () => `Not ${P.displayName()}`,
    setValue: (value) => {
      override = value;
      isOverridden = true;
    },
    first: P,
  };
};

export const First_Implies_Second = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<P, Q> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
    _kind: "implies",
    value: () => {
      if (isOverridden) {
        return override;
      }

      const first = P.value();
      const second = Q.value();
      return first === undefined || second === undefined
        ? undefined
        : !first || second;
    },
    displayName: () => `${P.displayName()} implies ${Q.displayName()}`,
    setValue: (value) => {
      override = value;
      isOverridden = true;
    },
    first: P,
    second: Q,
  };
};
//#endregion Proposition Operators

//#region Rules of Inference
// P -> Q
// P
// -------
// Q
const modus_ponens = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  PImpliesQ: Logical_ImpliesProposition<P, Q>,
  P: NoInfer<P>,
): Q => {
  // The underlying proposition `P` of `P_implies_Q` and the provided `P` must match for the inference to be valid
  if (!PropositionsEqual(PImpliesQ.first, P)) {
    throw new Error(
      `Invalid inference: "${PImpliesQ.first.displayName()}" does not match "${P.displayName()}"`,
    );
  }

  if (!PImpliesQ.value()) {
    throw new Error(
      `Invalid inference: "${PImpliesQ.first.displayName()}" does not imply "${PImpliesQ.second.displayName()}": implication is ${String(PImpliesQ.value())}`,
    );
  }

  if (!P.value()) {
    throw new Error(
      `Invalid inference: "${P.displayName()}" is not true, cannot infer "${PImpliesQ.second.displayName()}"`,
    );
  }

  PImpliesQ.second.setValue(true);
  return PImpliesQ.second;
};

export const rules_of_inference = {
  modus_ponens,
};
//#endregion Rules of Inference

//#region P2 Axioms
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
//#endregion P2 Axioms
