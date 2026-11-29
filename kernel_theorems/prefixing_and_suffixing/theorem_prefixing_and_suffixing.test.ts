import { createSimpleProposition } from "../../kernel/helpers.ts";
import { Prefixing, Suffixing } from "./theorem_prefixing_and_suffixing.ts";

const checkPrefixing = () => {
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
      propositionZValues.map((Z) => {
        return Prefixing(X, Y, Z);
      }),
    ),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem Prefixing does not hold!`);
  }
};

checkPrefixing();

const checkSuffixing = () => {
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
      propositionZValues.map((Z) => {
        return Suffixing(X, Y, Z);
      }),
    ),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem Suffixing does not hold!`);
  }
};

checkSuffixing();
