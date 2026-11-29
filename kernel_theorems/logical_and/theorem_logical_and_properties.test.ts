import { createSimpleProposition } from "../../kernel/helpers.ts";
import {
  LogicalAndLeftElimination,
  LogicalAndRightElimination,
  LogicalAndIntroduction,
} from "./theorem_logical_and_properties.ts";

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
    throw new Error(`Theorem LogicalAndLeftElimination does not hold!`);
  }
};

checkLogicalAndLeftElimination();

const checkLogicalAndRightElimination = () => {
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
    propositionYValues.map((Y) => LogicalAndRightElimination(X, Y)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem LogicalAndRightElimination does not hold!`);
  }
};

checkLogicalAndRightElimination();

const checkLogicalAndIntroduction = () => {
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
    propositionYValues.map((Y) => LogicalAndIntroduction(X, Y)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem LogicalAndIntroduction does not hold!`);
  }
};

checkLogicalAndIntroduction();
