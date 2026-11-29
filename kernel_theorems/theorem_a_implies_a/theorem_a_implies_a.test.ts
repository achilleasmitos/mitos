import { createSimpleProposition } from "../../kernel/index.ts";
import { AImpliesA } from "./theorem_a_implies_a.ts";

const check = () => {
  const undefinedProp = createSimpleProposition(
    undefined,
    "undefinedPropositionA",
  );
  const falseProp = createSimpleProposition(false, "falsePropositionA");
  const trueProp = createSimpleProposition(true, "truePropositionA");

  if (
    !AImpliesA(undefinedProp).value() ||
    !AImpliesA(falseProp).value() ||
    !AImpliesA(trueProp).value()
  ) {
    throw new Error("Theorem 'A implies A' does not stand!");
  }
};

check();
