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
const modus_ponens = <Proposition extends SimpleProposition>(
  implication: FirstImpliesSecond_ReturnType<Proposition>,
): Proposition => {
  if (!implication.value()) {
    throw new Error(
      `Invalid inference: "${implication.first.displayName()}" does not imply "${implication.second.displayName()}": implication is ${String(implication.value())}`,
    );
  }

  if (!implication.first.value()) {
    throw new Error(
      `Invalid inference: "${implication.first.displayName()}" is false, cannot infer "${implication.second.displayName()}"`,
    );
  }

  implication.second.setValue(true);
  return implication.second;
};

const modus_tollens = <Proposition extends SimpleProposition>(
  implication: FirstImpliesSecond_ReturnType<Proposition>,
): Proposition => {
  if (!implication.value()) {
    throw new Error(
      `Invalid inference: "${implication.first.displayName()}" does not imply "${implication.second.displayName()}": implication is ${String(implication.value())}`,
    );
  }

  if (!Logical_Not(implication.second).value()) {
    throw new Error(
      `Invalid inference: "${implication.second.displayName()}" is true, cannot infer "${implication.first.displayName()}"`,
    );
  }

  const notFirst = Logical_Not(implication.first);
  notFirst.setValue(true);
  return notFirst as unknown as Proposition;
};

const hypothetical_syllogism = <Proposition extends SimpleProposition>(
  firstImpliesSecond: FirstImpliesSecond_ReturnType<Proposition>,
  secondImpliesThird: FirstImpliesSecond_ReturnType<Proposition>,
): Proposition => {
  if (!firstImpliesSecond.value()) {
    throw new Error(
      `Invalid inference: "${firstImpliesSecond.first.displayName()}" does not imply "${firstImpliesSecond.second.displayName()}"`,
    );
  }

  if (!secondImpliesThird.value()) {
    throw new Error(
      `Invalid inference: "${secondImpliesThird.first.displayName()}" does not imply "${secondImpliesThird.second.displayName()}"`,
    );
  }

  const firstImpliesThird = First_Implies_Second(
    firstImpliesSecond.first,
    secondImpliesThird.second,
  );
  firstImpliesThird.setValue(true);
  return firstImpliesThird as unknown as Proposition;
};

const disjunctive_syllogism = <Proposition extends SimpleProposition>(
  P_Or_Q: Logical_Or_ReturnType<Proposition>,
): Proposition => {
  if (!P_Or_Q.value()) {
    throw new Error(
      `Invalid inference: Neither "${P_Or_Q.first.displayName()}" nor "${P_Or_Q.second.displayName()}" is true`,
    );
  }

  if (!Logical_Not(P_Or_Q.first).value()) {
    throw new Error(
      `Invalid inference: "${P_Or_Q.first.displayName()}" is true, cannot infer "${P_Or_Q.second.displayName()}"`,
    );
  }

  P_Or_Q.second.setValue(true);
  return P_Or_Q.second;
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
