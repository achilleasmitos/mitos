import {
  First_Implies_Second,
  type LogicalProposition,
} from "../../kernel";
import { checkTheorem } from "../../testing/helpers.ts";
import { LiftImplicationUnderContext } from "./theorem_lift_implication_under_context.ts";

const checkLiftImplicationUnderContext = (
  context: LogicalProposition,
  X: LogicalProposition,
  Y: LogicalProposition,
  Z: LogicalProposition,
) =>
  LiftImplicationUnderContext(
    context,
    First_Implies_Second(X, First_Implies_Second(Y, Z)),
  );

checkTheorem(
  checkLiftImplicationUnderContext,
  "LiftImplicationUnderContext",
);
