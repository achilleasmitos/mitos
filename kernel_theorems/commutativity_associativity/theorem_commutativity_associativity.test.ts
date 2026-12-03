import { checkTheorem } from "#testing/helpers";

import {
  AndAssociativityForward,
  AndAssociativityReverse,
  AndCommutativityForward,
  AndCommutativityReverse,
  OrAssociativityForward,
  OrAssociativityReverse,
  OrCommutativityForward,
  OrCommutativityReverse,
} from "./theorem_commutativity_associativity";

checkTheorem(AndCommutativityForward);
checkTheorem(AndCommutativityReverse);
checkTheorem(OrCommutativityForward);
checkTheorem(OrCommutativityReverse);
checkTheorem(AndAssociativityForward);
checkTheorem(AndAssociativityReverse);
checkTheorem(OrAssociativityForward);
checkTheorem(OrAssociativityReverse);
