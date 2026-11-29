import { p2_axioms } from "../../kernel/axioms.ts";
import type {
  Logical_ImpliesProposition,
  LogicalProposition,
} from "../../kernel/definitions.ts";
import { First_Implies_Second } from "../../kernel/proposition_operators.ts";
import { rules_of_inference } from "../../kernel/rules_of_inference.ts";
import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism.ts";
import { Prefixing } from "../prefixing_and_suffixing/theorem_prefixing_and_suffixing.ts";

// (X -> (Y -> Z)) -> ((Context -> X) -> ((Context -> Y) -> (Context -> Z)))
// i.e. if both X and Y imply Z, and Context implies both X and Y, then Context implies Z
export const LiftImplicationUnderContext = <
  Context extends LogicalProposition,
  X extends LogicalProposition,
  Y extends LogicalProposition,
  Z extends LogicalProposition,
>(
  context: Context,
  XImplies_YImpliesZ: Logical_ImpliesProposition<
    X,
    Logical_ImpliesProposition<Y, Z>
  >,
): Logical_ImpliesProposition<
  Logical_ImpliesProposition<X, Logical_ImpliesProposition<Y, Z>>,
  Logical_ImpliesProposition<
    Logical_ImpliesProposition<Context, X>,
    Logical_ImpliesProposition<
      Logical_ImpliesProposition<Context, Y>,
      Logical_ImpliesProposition<Context, Z>
    >
  >
> => {
  const X = XImplies_YImpliesZ.first;
  const Y = XImplies_YImpliesZ.second.first;
  const Z = XImplies_YImpliesZ.second.second;
  const premiseImpliesContextImpliesPremise = p2_axioms.Axiom1(
    XImplies_YImpliesZ,
    context,
  );
  const contextImpliesPremiseImpliesResult = p2_axioms.Axiom2(
    context,
    X,
    First_Implies_Second(Y, Z),
  );
  const premiseImpliesContextXImpliesContextYImpliesZ = HypotheticalSyllogism(
    premiseImpliesContextImpliesPremise,
    contextImpliesPremiseImpliesResult,
  );
  const contextYImpliesContextZ = p2_axioms.Axiom2(context, Y, Z);
  const contextXImpliesContextYImpliesContextZ =
    rules_of_inference.modus_ponens(
      Prefixing(
        First_Implies_Second(context, X),
        First_Implies_Second(context, First_Implies_Second(Y, Z)),
        First_Implies_Second(
          First_Implies_Second(context, Y),
          First_Implies_Second(context, Z),
        ),
      ),
      contextYImpliesContextZ,
    );
  const result = HypotheticalSyllogism(
    premiseImpliesContextXImpliesContextYImpliesZ,
    contextXImpliesContextYImpliesContextZ,
  );

  return result;
};
