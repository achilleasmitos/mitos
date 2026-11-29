import { p2_axioms } from "../../kernel/axioms.ts";
import type {
  Logical_ImpliesProposition,
  LogicalProposition,
} from "../../kernel/definitions.ts";
import { First_Implies_Second } from "../../kernel/proposition_operators.ts";
import { rules_of_inference } from "../../kernel/rules_of_inference.ts";

// Also known as: Transitivity of Implication, or simply Chaining
// X -> Y
// Y -> Z
// ------
// X -> Z
export const HypotheticalSyllogism = <
  X extends LogicalProposition,
  Y extends LogicalProposition,
  Z extends LogicalProposition,
>(
  X: X,
  Y: Y,
  Z: Z,
): Logical_ImpliesProposition<X, Z> => {
  //#region Setup
  const XImpliesY = First_Implies_Second(X, Y); // X -> Y
  const YImpliesZ = First_Implies_Second(Y, Z); // Y -> Z
  if (!XImpliesY.value()) {
    throw new Error(
      `Hypothetical Syllogism cannot be applied, ${XImpliesY.displayName()} is ${String(XImpliesY.value())}`,
    );
  }
  if (!YImpliesZ.value()) {
    throw new Error(
      `Hypothetical Syllogism cannot be applied, ${YImpliesZ.displayName()} is ${String(YImpliesZ.value())}`,
    );
  }
  //#endregion Setup

  const a1 = p2_axioms.Axiom1(YImpliesZ, X); // (Y -> Z) -> (X -> (Y -> Z))
  const XImplies_YImpliesZ = rules_of_inference.modus_ponens(a1, YImpliesZ); // X -> (Y -> Z)
  const a2 = p2_axioms.Axiom2(X, Y, Z); // (X -> (Y -> Z)) -> ((X -> Y) -> ( x -> Z))
  const firstPreconditionImpliesResult = rules_of_inference.modus_ponens(
    a2,
    XImplies_YImpliesZ,
  ); // (X -> Y) -> (X -> Z)
  const result = rules_of_inference.modus_ponens(
    firstPreconditionImpliesResult,
    XImpliesY,
  ); // X -> Z

  return result;
};
