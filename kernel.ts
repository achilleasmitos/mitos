type SimpleProposition = {
  value: () => boolean | undefined;
  displayName: () => string;
  setValue: (value: boolean | undefined) => void;
};

const createSimpleProposition = (
  initialValue: boolean | undefined,
  name: string,
): SimpleProposition => {
  let currentValue = initialValue;

  return {
    value: () => currentValue,
    displayName: () => name,
    setValue: (value) => {
      currentValue = value;
    },
  };
};

type Logical_Not_ReturnType<Proposition extends SimpleProposition> =
  SimpleProposition & {
    first: Proposition;
  };

const Logical_Not = <Proposition extends SimpleProposition>(
  P: Proposition,
): Logical_Not_ReturnType<Proposition> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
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

type Logical_And_ReturnType<Proposition extends SimpleProposition> =
  SimpleProposition & {
    first: Proposition;
    second: Proposition;
  };

const Logical_And = <Proposition extends SimpleProposition>(
  P: Proposition,
  Q: Proposition,
): Logical_And_ReturnType<Proposition> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
    value: () => {
      if (isOverridden) {
        return override;
      }

      const first = P.value();
      const second = Q.value();
      return first === undefined || second === undefined
        ? undefined
        : first && second;
    },
    displayName: () => `${P.displayName()} and ${Q.displayName()}`,
    setValue: (value) => {
      override = value;
      isOverridden = true;
    },
    first: P,
    second: Q,
  };
};

type Logical_Or_ReturnType<Proposition extends SimpleProposition> =
  SimpleProposition & {
    first: Proposition;
    second: Proposition;
  };

const Logical_Or = <Proposition extends SimpleProposition>(
  P: Proposition,
  Q: Proposition,
): Logical_Or_ReturnType<Proposition> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
    value: () => {
      if (isOverridden) {
        return override;
      }

      const first = P.value();
      const second = Q.value();
      return first === undefined || second === undefined
        ? undefined
        : first || second;
    },
    displayName: () => `${P.displayName()} or ${Q.displayName()}`,
    setValue: (value) => {
      override = value;
      isOverridden = true;
    },
    first: P,
    second: Q,
  };
};

type FirstImpliesSecond_ReturnType<Proposition extends SimpleProposition> =
  SimpleProposition & {
    first: Proposition;
    second: Proposition;
  };

const First_Implies_Second = <Proposition extends SimpleProposition>(
  P: Proposition,
  Q: Proposition,
): FirstImpliesSecond_ReturnType<Proposition> => {
  let override: boolean | undefined;
  let isOverridden = false;

  return {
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
// TODO: Sync with https://en.wikipedia.org/wiki/Propositional_logic#Inference_rules,
// as some rules (for example, disjunctive syllogism) are not primitive and can be constructed
// from the set of 10 primitive rules given here.
const modus_ponens = <Proposition extends SimpleProposition>(
  P_implies_Q: FirstImpliesSecond_ReturnType<Proposition>,
  P: Proposition, // Note: not necessary as in the other rules, but included for consistency and uniformity with how the rules are stated in formal language
): Proposition => {
  // Sanity check: the underlying proposition `P` of `P_implies_Q` and the provided `P` must match for the inference to be valid
  if (P_implies_Q.first !== P) {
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

const modus_tollens = <Proposition extends SimpleProposition>(
  P_implies_Q: FirstImpliesSecond_ReturnType<Proposition>,
  NotQ: Logical_Not_ReturnType<Proposition>, // Note: NotQ is treated as a different proposition from ~Q
): Proposition => {
  // The underlying proposition `Q` of `P_implies_Q` and `NotQ` must match for the inference to be valid
  if (P_implies_Q.second !== NotQ.first) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.second.displayName()}" does not match "${NotQ.first.displayName()}"`,
    );
  }

  if (!P_implies_Q.value()) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.first.displayName()}" does not imply "${P_implies_Q.second.displayName()}": implication is ${String(P_implies_Q.value())}`,
    );
  }

  if (!NotQ.value()) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.second.displayName()}" is not true, cannot infer "${P_implies_Q.first.displayName()}"`,
    );
  }

  const notFirst = Logical_Not(P_implies_Q.first);
  notFirst.setValue(true);
  return notFirst as unknown as Proposition;
};

const hypothetical_syllogism = <Proposition extends SimpleProposition>(
  P_implies_Q: FirstImpliesSecond_ReturnType<Proposition>,
  Q_implies_R: FirstImpliesSecond_ReturnType<Proposition>,
): Proposition => {
  // The underlying proposition `Q` of `P_implies_Q` and `Q_implies_R` must match for the inference to be valid
  if (P_implies_Q.second !== Q_implies_R.first) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.second.displayName()}" does not match "${Q_implies_R.first.displayName()}"`,
    );
  }

  if (!P_implies_Q.value()) {
    throw new Error(
      `Invalid inference: "${P_implies_Q.first.displayName()}" does not imply "${P_implies_Q.second.displayName()}"`,
    );
  }

  if (!Q_implies_R.value()) {
    throw new Error(
      `Invalid inference: "${Q_implies_R.first.displayName()}" does not imply "${Q_implies_R.second.displayName()}"`,
    );
  }

  const P_implies_R = First_Implies_Second(
    P_implies_Q.first,
    Q_implies_R.second,
  );
  P_implies_R.setValue(true);
  return P_implies_R as unknown as Proposition;
};

const disjunctive_syllogism = <Proposition extends SimpleProposition>(
  P_or_Q: Logical_Or_ReturnType<Proposition>,
  NotP: Logical_Not_ReturnType<Proposition>, // Note: NotP is treated as a different proposition from ~P
): Proposition => {
  // The underlying proposition `P` of `P_or_Q` and `NotP` must match for the inference to be valid
  if (P_or_Q.first !== NotP.first) {
    throw new Error(
      `Invalid inference: "${P_or_Q.first.displayName()}" does not match "${NotP.first.displayName()}"`,
    );
  }

  if (!P_or_Q.value()) {
    throw new Error(`Invalid inference: "${P_or_Q.displayName()}" is not true`);
  }

  if (!NotP.value()) {
    throw new Error(
      `Invalid inference: "${P_or_Q.first.displayName()}" is not true, cannot infer "${P_or_Q.second.displayName()}"`,
    );
  }

  P_or_Q.second.setValue(true);
  return P_or_Q.second;
};

const double_negation_elimination = <Proposition extends SimpleProposition>(
  NotNotP: Logical_Not_ReturnType<Logical_Not_ReturnType<Proposition>>,
): Proposition => {
  if (!NotNotP.value()) {
    throw new Error(
      `Invalid inference: "${NotNotP.displayName()}" is not true, cannot infer "${NotNotP.first.first.displayName()}"`,
    );
  }

  NotNotP.first.first.setValue(true);
  return NotNotP.first.first;
};

const rules_of_inference = {
  modus_ponens,
  modus_tollens,
  hypothetical_syllogism,
  disjunctive_syllogism,
  double_negation_elimination,
};
//#endregion Rules of Inference

export {
  createSimpleProposition,
  Logical_Not,
  Logical_And,
  Logical_Or,
  First_Implies_Second,
  rules_of_inference,
};
