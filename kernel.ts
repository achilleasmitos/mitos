export type PropositionType = "simple" | "not" | "implies";

type PropositionBase = {
  value: () => boolean | undefined;
  displayName: () => string;
  setValue: (value: boolean | undefined) => void;
};

export type SimpleProposition = PropositionBase & {
  readonly _type: "simple";
};

type Logical_Not_ReturnType<Proposition> = PropositionBase & {
  readonly _type: "not";
  first: Proposition;
};

export type Logical_Implies_ReturnType<Proposition> = PropositionBase & {
  readonly _type: "implies";
  first: Proposition;
  second: Proposition;
};

export type GeneralProposition<Proposition> =
  | SimpleProposition
  | Logical_Not_ReturnType<Proposition>
  | Logical_Implies_ReturnType<Proposition>;

const createSimpleProposition = (
  initialValue: boolean | undefined,
  name: string,
): SimpleProposition => {
  let currentValue = initialValue;

  return {
    _type: "simple",
    value: () => currentValue,
    displayName: () => name,
    setValue: (value) => {
      currentValue = value;
    },
  };
};

export const PropositionsEqual = <
  Proposition extends GeneralProposition<Proposition>,
>(
  A: GeneralProposition<Proposition>,
  B: GeneralProposition<Proposition>,
): boolean => {
  if (A._type === B._type) {
    return false;
  }

  switch (A._type) {
    case "simple":
      return A === B;
    case "not":
      return PropositionsEqual(
        A.first,
        (B as Logical_Not_ReturnType<Proposition>).first,
      );
    case "implies":
      return (
        PropositionsEqual(
          A.first,
          (B as Logical_Implies_ReturnType<Proposition>).first,
        ) &&
        PropositionsEqual(
          A.second,
          (B as Logical_Implies_ReturnType<Proposition>).second,
        )
      );
  }
};

const Logical_Not = <Proposition extends PropositionBase>(
  P: Readonly<Proposition>,
): Logical_Not_ReturnType<Proposition> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
    _type: "not",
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

const First_Implies_Second = <Proposition extends PropositionBase>(
  P: Readonly<Proposition>,
  Q: Readonly<Proposition>,
): Logical_Implies_ReturnType<Proposition> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
    _type: "implies",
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

//#region Rules of Inference
const modus_ponens = <Proposition extends GeneralProposition<Proposition>>(
  P_implies_Q: Logical_Implies_ReturnType<Proposition>,
  P: Proposition, // Note: not necessary as in the other rules, but included for consistency and uniformity with how the rules are stated in formal language
): Proposition => {
  // Sanity check: the underlying proposition `P` of `P_implies_Q` and the provided `P` must match for the inference to be valid
  if (PropositionsEqual(P_implies_Q.first, P)) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.first.displayName()}" does not match "${P.displayName()}"`,
    );
  }

  if (!P_implies_Q.value()) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.first.displayName()}" does not imply "${P_implies_Q.second.displayName()}": implication is ${String(P_implies_Q.value())}`,
    );
  }

  if (!P.value()) {
    throw new Error(
      `Invalid inference: "${P.displayName()}" is not true, cannot infer "${P_implies_Q.second.displayName()}"`,
    );
  }

  P_implies_Q.second.setValue(true);
  return P_implies_Q.second;
};

const rules_of_inference = {
  modus_ponens,
};
//#endregion Rules of Inference

export {
  createSimpleProposition,
  Logical_Not,
  First_Implies_Second,
  rules_of_inference,
};

//#region P2 Axioms
const Axiom1 = <Proposition extends PropositionBase>(
  P: Proposition,
  Q: Proposition,
): Logical_Implies_ReturnType<Proposition> => {
  const QImpliesP = First_Implies_Second(Q, P) as unknown as Proposition;
  const PImplies_QImpliesP_ = First_Implies_Second<Proposition>(P, QImpliesP);
  PImplies_QImpliesP_.setValue(true);

  return PImplies_QImpliesP_;
};

const Axiom2 = <Proposition extends PropositionBase>(
  P: Proposition,
  Q: Proposition,
  R: Proposition,
): Logical_Implies_ReturnType<Proposition> => {
  const QImpliesR = First_Implies_Second(Q, R) as unknown as Proposition;
  const PImplies_QImpliesR_ = First_Implies_Second(
    P,
    QImpliesR,
  ) as unknown as Proposition;
  const PImpliesQ = First_Implies_Second(P, Q) as unknown as Proposition;
  const PImpliesR = First_Implies_Second(P, R) as unknown as Proposition;
  const _PImpliesQ_Implies_PImpliesR_ = First_Implies_Second(
    PImpliesQ,
    PImpliesR,
  ) as unknown as Proposition;
  const _PImplies_QImpliesR__Implies__PImpliesQ_Implies_PImpliesR__ =
    First_Implies_Second<Proposition>(
      PImplies_QImpliesR_,
      _PImpliesQ_Implies_PImpliesR_,
    );
  _PImplies_QImpliesR__Implies__PImpliesQ_Implies_PImpliesR__.setValue(true);

  return _PImplies_QImpliesR__Implies__PImpliesQ_Implies_PImpliesR__;
};

const Axiom3 = <Proposition extends PropositionBase>(
  P: Proposition,
  Q: Proposition,
): Logical_Implies_ReturnType<Proposition> => {
  const NotP = Logical_Not(P) as unknown as Proposition;
  const NotQ = Logical_Not(Q) as unknown as Proposition;
  const NotPImpliesNotQ = First_Implies_Second(
    NotP,
    NotQ,
  ) as unknown as Proposition;
  const QImpliesP = First_Implies_Second(Q, P) as unknown as Proposition;
  const _NotPImpliesNotQ_Implies_QImpliesP_ = First_Implies_Second<Proposition>(
    NotPImpliesNotQ,
    QImpliesP,
  );
  _NotPImpliesNotQ_Implies_QImpliesP_.setValue(true);

  return _NotPImpliesNotQ_Implies_QImpliesP_;
};

export const p2_axioms = {
  Axiom1,
  Axiom2,
  Axiom3,
};
//#endregion P2 Axioms
