import { createSimpleProposition } from "../../kernel/helpers.ts";
import { ContrapositionOfImplication } from "./theorem_contraposition_of_implication.ts";

const check = () => {
  const propositionPValues = [
    createSimpleProposition(undefined, "undefinedPropositionP"),
    createSimpleProposition(false, "falsePropositionP"),
    createSimpleProposition(true, "truePropositionP"),
  ];
  const propositionQValues = [
    createSimpleProposition(undefined, "undefinedPropositionQ"),
    createSimpleProposition(false, "falsePropositionQ"),
    createSimpleProposition(true, "truePropositionQ"),
  ];

  const results = propositionPValues.flatMap((P) =>
    propositionQValues.map((Q) => ContrapositionOfImplication(P, Q)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem ContrapositionOfImplication does not hold!`);
  }
};

check();
