import { createSimpleProposition } from "../../kernel/helpers.ts";
import {
  LogicalOrElimination,
  LogicalOrLeftIntroduction,
  LogicalOrRightIntroduction,
} from "./theorem_logical_or_properties.ts";

const checkLogicalOrLeftIntroduction = () => {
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
    propositionYValues.map((Y) => LogicalOrLeftIntroduction(X, Y)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem LogicalOrLeftIntroduction does not hold!`);
  }
};

checkLogicalOrLeftIntroduction();

const checkLogicalOrRightIntroduction = () => {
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
    propositionYValues.map((Y) => LogicalOrRightIntroduction(X, Y)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem LogicalOrRightIntroduction does not hold!`);
  }
};

checkLogicalOrRightIntroduction();

const checkLogicalOrElimination = () => {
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

  const undefinedPropZ = createSimpleProposition(
    undefined,
    "undefinedPropositionZ",
  );
  const falsePropZ = createSimpleProposition(false, "falsePropositionZ");
  const truePropZ = createSimpleProposition(true, "truePropositionZ");
  const propositionZValues = [undefinedPropZ, falsePropZ, truePropZ];

  const results = propositionXValues.flatMap((X) =>
    propositionYValues.flatMap((Y) =>
      propositionZValues.map((Z) => LogicalOrElimination(X, Y, Z)),
    ),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem LogicalOrElimination does not hold!`);
  }
};

checkLogicalOrElimination();
