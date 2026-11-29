import { checkTheorem } from "../../testing/helpers";
import {
  LogicalAndIntroduction,
  LogicalAndLeftElimination,
  LogicalAndRightElimination,
} from "./theorem_logical_and_properties";

checkTheorem(LogicalAndLeftElimination);
checkTheorem(LogicalAndRightElimination);
checkTheorem(LogicalAndIntroduction);
