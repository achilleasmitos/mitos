import { checkTheorem } from "../../testing/helpers.ts";
import {
  LogicalOrElimination,
  LogicalOrLeftIntroduction,
  LogicalOrRightIntroduction,
} from "./theorem_logical_or_properties.ts";

checkTheorem(LogicalOrLeftIntroduction);
checkTheorem(LogicalOrRightIntroduction);
checkTheorem(LogicalOrElimination);
