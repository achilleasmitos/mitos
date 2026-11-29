import { createSimpleProposition, type LogicalProposition } from "../kernel";
import { checkTheorem, getPropositionCombinations } from "./helpers";

const checkThreeParameterCombinations = () => {
  const fn = (
    _first: LogicalProposition,
    _second: LogicalProposition,
    _third: LogicalProposition,
  ) => undefined;
  const combinations = getPropositionCombinations(fn);
  const values = combinations.map((combination) =>
    combination
      .map((proposition) =>
        proposition.value() === undefined
          ? "undefined"
          : String(proposition.value()),
      )
      .join(","),
  );

  if (combinations.length !== 27 || new Set(values).size !== 27) {
    throw new Error("Expected all 27 three-parameter value combinations.");
  }
};

const checkZeroParameterCombination = () => {
  const combinations = getPropositionCombinations(() => undefined);

  if (combinations.length !== 1 || combinations[0].length !== 0) {
    throw new Error(
      "Expected one empty combination for a zero-parameter function.",
    );
  }
};

const checkTheoremValidation = () => {
  const validFunction = (_proposition: LogicalProposition) =>
    createSimpleProposition(true, "true");
  checkTheorem(validFunction);

  const invalidFunction = (proposition: LogicalProposition) =>
    createSimpleProposition(proposition.value() === true, "result");
  try {
    checkTheorem(invalidFunction, "Custom theorem name");
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Theorem Custom theorem name does not hold!"
    ) {
      return;
    }

    throw error;
  }

  throw new Error(
    "Expected checkTheorem to reject a theorem with no true result.",
  );
};

const checkUndefinedTheoremResultIsRejected = () => {
  const undefinedFunction = () =>
    createSimpleProposition(undefined, "undefined");
  try {
    checkTheorem(undefinedFunction);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Theorem undefinedFunction does not hold!"
    ) {
      return;
    }

    throw error;
  }

  throw new Error("Expected checkTheorem to reject an undefined result.");
};

checkThreeParameterCombinations();
checkZeroParameterCombination();
checkTheoremValidation();
checkUndefinedTheoremResultIsRejected();
