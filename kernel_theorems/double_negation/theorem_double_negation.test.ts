import { checkTheorem } from "../../testing/helpers";
import {
  DoubleNegationElimination,
  DoubleNegationIntroduction,
} from "./theorem_double_negation";

checkTheorem(DoubleNegationElimination);
checkTheorem(DoubleNegationIntroduction);
