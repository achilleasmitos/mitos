import { checkTheorem } from "#testing/helpers";

import {
  AndAbsorptionForward,
  AndAbsorptionReverse,
  AndOverOrDistributivityForward,
  AndOverOrDistributivityReverse,
  OrAbsorptionForward,
  OrAbsorptionReverse,
  OrOverAndDistributivityForward,
  OrOverAndDistributivityReverse,
} from "./theorem_distributivity_absorption";

checkTheorem(AndOverOrDistributivityForward);
checkTheorem(AndOverOrDistributivityReverse);
checkTheorem(OrOverAndDistributivityForward);
checkTheorem(OrOverAndDistributivityReverse);
checkTheorem(AndAbsorptionForward);
checkTheorem(AndAbsorptionReverse);
checkTheorem(OrAbsorptionForward);
checkTheorem(OrAbsorptionReverse);
