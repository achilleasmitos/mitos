import { checkTheorem } from "#testing/helpers";

import {
  DeMorganAndToOrForward,
  DeMorganAndToOrReverse,
  DeMorganOrToAndForward,
  DeMorganOrToAndReverse,
} from "./theorem_de_morgans_laws";

checkTheorem(DeMorganAndToOrForward);
checkTheorem(DeMorganAndToOrReverse);
checkTheorem(DeMorganOrToAndForward);
checkTheorem(DeMorganOrToAndReverse);
