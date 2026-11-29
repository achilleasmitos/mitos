import type {
  LogicalProposition,
  Logical_SimpleProposition,
  Logical_ImpliesProposition,
  Logical_NotProposition,
} from "./definitions.ts";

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
