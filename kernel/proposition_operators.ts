import type {
  LogicalProposition,
  Logical_NotProposition,
  Logical_ImpliesProposition,
} from "./definitions.ts";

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
