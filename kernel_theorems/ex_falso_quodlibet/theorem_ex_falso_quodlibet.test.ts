import { createSimpleProposition } from "../../kernel/helpers.ts";
import { EFQ } from "./theorem_ex_falso_quodlibet.ts";

const check = () => {
  const undefinedPropP = createSimpleProposition(
    undefined,
    "undefinedPropositionP",
  );
  const falsePropP = createSimpleProposition(false, "falsePropositionP");
  const truePropP = createSimpleProposition(true, "truePropositionP");
  const propositionPValues = [undefinedPropP, falsePropP, truePropP];

  const undefinedPropQ = createSimpleProposition(
    undefined,
    "undefinedPropositionQ",
  );
  const falsePropQ = createSimpleProposition(false, "falsePropositionQ");
  const truePropQ = createSimpleProposition(true, "truePropositionQ");
  const propositionQValues = [undefinedPropQ, falsePropQ, truePropQ];

  const results = propositionPValues.flatMap((P) =>
    propositionQValues.map((Q) => EFQ(P, Q)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem EFQ does not hold!`);
  }
};

check();
