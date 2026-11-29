import { checkTheorem } from "../../testing/helpers";
import {
  LogicalOrElimination,
  LogicalOrLeftIntroduction,
  LogicalOrRightIntroduction,
} from "./theorem_logical_or_properties";

checkTheorem(LogicalOrLeftIntroduction);
checkTheorem(LogicalOrRightIntroduction);
checkTheorem(LogicalOrElimination);
