import {
  type Logical_ImpliesProposition,
  type LogicalProposition,
  p2_axioms,
  rules_of_inference,
} from "../../kernel";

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
  XImpliesY: Logical_ImpliesProposition<X, Y>,
  YImpliesZ: Logical_ImpliesProposition<Y, Z>,
): Logical_ImpliesProposition<X, Z> => {
  //#region Setup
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

  const a1 = p2_axioms.Axiom1(YImpliesZ, XImpliesY.first); // (Y -> Z) -> (X -> (Y -> Z))
  const XImplies_YImpliesZ = rules_of_inference.modus_ponens(a1, YImpliesZ); // X -> (Y -> Z)
  const a2 = p2_axioms.Axiom2(
    XImpliesY.first,
    YImpliesZ.first,
    YImpliesZ.second,
  ); // (X -> (Y -> Z)) -> ((X -> Y) -> ( X -> Z))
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
