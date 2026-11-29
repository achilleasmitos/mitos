import { checkTheorem } from "../../testing/helpers.ts";
import {
  DoubleNegationElimination,
  DoubleNegationIntroduction,
} from "./theorem_double_negation.ts";

checkTheorem(DoubleNegationElimination);
checkTheorem(DoubleNegationIntroduction);
