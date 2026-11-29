import { createSimpleProposition } from "../../kernel/helpers.ts";
import { First_Implies_Second } from "../../kernel/proposition_operators.ts";
import { LiftImplicationUnderContext } from "./theorem_lift_implication_under_context.ts";

const check = () => {
  const contextValues = [
    createSimpleProposition(undefined, "undefinedContext"),
    createSimpleProposition(false, "falseContext"),
    createSimpleProposition(true, "trueContext"),
  ];
  const xValues = [
    createSimpleProposition(undefined, "undefinedX"),
    createSimpleProposition(false, "falseX"),
    createSimpleProposition(true, "trueX"),
  ];
  const yValues = [
    createSimpleProposition(undefined, "undefinedY"),
    createSimpleProposition(false, "falseY"),
    createSimpleProposition(true, "trueY"),
  ];
  const zValues = [
    createSimpleProposition(undefined, "undefinedZ"),
    createSimpleProposition(false, "falseZ"),
    createSimpleProposition(true, "trueZ"),
  ];

  const results = contextValues.flatMap((context) =>
    xValues.flatMap((X) =>
      yValues.flatMap((Y) =>
        zValues.map((Z) => {
          const XImpliesYImpliesZ = First_Implies_Second(
            X,
            First_Implies_Second(Y, Z),
          );

          return LiftImplicationUnderContext(context, XImpliesYImpliesZ);
        }),
      ),
    ),
  );
  if (!results.every((result) => result.value())) {
    throw new Error(`Theorem LiftImplicationUnderContext does not hold!`);
  }
};

check();
