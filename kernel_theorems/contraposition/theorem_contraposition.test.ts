import { createSimpleProposition } from "../../kernel/helpers.ts";
import { Contraposition } from "./theorem_contraposition.ts";

const check = () => {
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
    propositionYValues.map((Y) => Contraposition(X, Y)),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem Contraposition does not hold!`);
  }
};

check();
