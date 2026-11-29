import { createSimpleProposition } from "../../kernel/helpers.ts";
import { LogicalAndLeftElimination } from "./theorem_logical_and_properties.ts";

const checkLogicalAndLeftElimination = () => {
  const undefinedPropX = createSimpleProposition(
    undefined,
    "undefinedPropositionX",
  );
  const falsePropX = createSimpleProposition(false, "falsePropositionX");
  const truePropX = createSimpleProposition(true, "truePropositionX");
  const propositionXValues = [undefinedPropX, falsePropX, truePropX];

  const undefinedPropY = createSimpleProposition(
    undefined,
    "undefinedPropositionY",
  );
  const falsePropY = createSimpleProposition(false, "falsePropositionY");
  const truePropY = createSimpleProposition(true, "truePropositionY");
  const propositionYValues = [undefinedPropY, falsePropY, truePropY];

  const results = propositionXValues.flatMap((X) =>
    propositionYValues.map((Y) => LogicalAndLeftElimination(X, Y)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem HypotheticalSyllogism does not hold!`);
  }
};

checkLogicalAndLeftElimination();
