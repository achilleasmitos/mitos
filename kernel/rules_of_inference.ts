import type {
  LogicalProposition,
  Logical_ImpliesProposition,
} from "./definitions.ts";
import { PropositionsEqual } from "./helpers.ts";

// P -> Q
// P
// -------
// Q
const modus_ponens = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  PImpliesQ: Logical_ImpliesProposition<P, Q>,
  P: NoInfer<P>,
): Q => {
  // The underlying proposition `P` of `P_implies_Q` and the provided `P` must match for the inference to be valid
  if (!PropositionsEqual(PImpliesQ.first, P)) {
    throw new Error(
      `Invalid inference: "${PImpliesQ.first.displayName()}" does not match "${P.displayName()}"`,
    );
  }

  if (!PImpliesQ.value()) {
    throw new Error(
      `Invalid inference: "${PImpliesQ.first.displayName()}" does not imply "${PImpliesQ.second.displayName()}": implication is ${String(PImpliesQ.value())}`,
    );
  }

  if (!P.value()) {
    throw new Error(
      `Invalid inference: "${P.displayName()}" is not true, cannot infer "${PImpliesQ.second.displayName()}"`,
    );
  }

  PImpliesQ.second.setValue(true);
  return PImpliesQ.second;
};

export const rules_of_inference = {
  modus_ponens,
};
