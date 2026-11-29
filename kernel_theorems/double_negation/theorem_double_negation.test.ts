import { createSimpleProposition } from "../../kernel/helpers.ts";
import {
  DoubleNegationElimination,
  DoubleNegationIntroduction,
} from "./theorem_double_negation.ts";

const checkDoubleNegationElimination = () => {
  const undefinedPropP = createSimpleProposition(
    undefined,
    "undefinedPropositionP",
  );
  const falsePropP = createSimpleProposition(false, "falsePropositionP");
  const truePropP = createSimpleProposition(true, "truePropositionP");
  const propositionPValues = [undefinedPropP, falsePropP, truePropP];

  const results = propositionPValues.flatMap((P) =>
    DoubleNegationElimination(P),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem DoubleNegationElimination does not hold!`);
  }
};

checkDoubleNegationElimination();

const checkDoubleNegationIntroduction = () => {
  const undefinedPropP = createSimpleProposition(
    undefined,
    "undefinedPropositionP",
  );
  const falsePropP = createSimpleProposition(false, "falsePropositionP");
  const truePropP = createSimpleProposition(true, "truePropositionP");
  const propositionPValues = [undefinedPropP, falsePropP, truePropP];

  const results = propositionPValues.flatMap((P) =>
    DoubleNegationIntroduction(P),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem DoubleNegationIntroduction does not hold!`);
  }
};

checkDoubleNegationIntroduction();
