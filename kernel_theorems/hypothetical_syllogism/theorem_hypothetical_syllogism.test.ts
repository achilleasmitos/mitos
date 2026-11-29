import { createSimpleProposition } from "../../kernel/helpers.ts";
import { First_Implies_Second } from "../../kernel/proposition_operators.ts";
import { HypotheticalSyllogism } from "./theorem_hypothetical_syllogism.ts";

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
        const XImpliesY = First_Implies_Second(X, Y);
        const YImplesZ = First_Implies_Second(Y, Z);
        if (!XImpliesY.value() || !YImplesZ.value()) {
          return createSimpleProposition(
            true,
            "Dummy proposition, because theorem would not be applied",
          );
        }
        return HypotheticalSyllogism(XImpliesY, YImplesZ);
      }),
    ),
  );
  if (!results.some((applicationOfTheorem) => applicationOfTheorem.value())) {
    throw new Error(`Theorem HypotheticalSyllogism does not hold!`);
  }
};

check();
