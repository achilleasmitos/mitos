import { checkTheorem } from "../../testing/helpers.ts";
import {
  LogicalAndIntroduction,
  LogicalAndLeftElimination,
  LogicalAndRightElimination,
} from "./theorem_logical_and_properties.ts";

checkTheorem(LogicalAndLeftElimination);
checkTheorem(LogicalAndRightElimination);
checkTheorem(LogicalAndIntroduction);
