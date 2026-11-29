import { createSimpleProposition, type LogicalProposition } from "../kernel";

const propositionValues = [undefined, false, true] as const;

export const getPropositionCombinations = (
  fn: (...args: LogicalProposition[]) => unknown,
): LogicalProposition[][] => {
  let valueCombinations: (boolean | undefined)[][] = [[]];

  for (let index = 0; index < fn.length; index += 1) {
    valueCombinations = valueCombinations.flatMap((combination) =>
      propositionValues.map((value) => [...combination, value]),
    );
  }

  return valueCombinations.map((values) =>
    values.map((value, index) =>
      createSimpleProposition(value, `parameter${index + 1}`),
    ),
  );
};

export const checkTheorem = (
  theorem: (...args: LogicalProposition[]) => LogicalProposition,
  theoremName = theorem.name || "Unknown Theorem",
): void => {
  const results = getPropositionCombinations(theorem).map((propositions) =>
    theorem(...propositions),
  );

  if (results.some((result) => result.value() !== true)) {
    throw new Error(`Theorem ${theoremName} does not hold!`);
  }
};
