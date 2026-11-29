import {
  First_Implies_Second,
  type LogicalProposition,
} from "../../kernel";
import { getPropositionCombinations } from "../../testing/helpers.ts";
import { HypotheticalSyllogism } from "./theorem_hypothetical_syllogism.ts";

const checkHypotheticalSyllogism = (
  X: LogicalProposition,
  Y: LogicalProposition,
  Z: LogicalProposition,
) =>
  HypotheticalSyllogism(
    First_Implies_Second(X, Y),
    First_Implies_Second(Y, Z),
  );

const results = getPropositionCombinations(checkHypotheticalSyllogism).flatMap(
  ([X, Y, Z]) => {
    const XImpliesY = First_Implies_Second(X, Y);
    const YImpliesZ = First_Implies_Second(Y, Z);
    if (XImpliesY.value() !== true || YImpliesZ.value() !== true) {
      return [];
    }

    return [HypotheticalSyllogism(XImpliesY, YImpliesZ)];
  },
);

if (
  results.length === 0 ||
  results.some((applicationOfTheorem) => applicationOfTheorem.value() !== true)
) {
  throw new Error("Theorem HypotheticalSyllogism does not hold!");
}
