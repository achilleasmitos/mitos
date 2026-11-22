import {
  createSimpleProposition,
  Logical_Not,
  rules_of_inference,
} from "./kernel.ts";

const P = createSimpleProposition(
  undefined,
  "We were able to meet the deadline",
);
const NotNotP = Logical_Not(Logical_Not(P));

console.log("P:", P.displayName(), "=", P.value());
console.log(
  `"NotNotP (initial):"`,
  NotNotP.displayName(),
  "=",
  NotNotP.value(),
);

console.log(
  `\nIf we try double negation elimination now, it will throw an error because P (and hence NotNotP) is undefined:\n`,
);
try {
  const result = rules_of_inference.double_negation_elimination(NotNotP);
  console.log("Result:", result.displayName(), "=", result.value());
} catch (error) {
  console.error("Error:", (error as Error).message);
}

console.log(
  `\nWe are moving on in the proof, and find that NotNotP is true...\n`,
);
NotNotP.setValue(true);

console.log(`\nApplying double negation elimination to NotNotP:\n`);
const result = rules_of_inference.double_negation_elimination(NotNotP);
console.log("Result:", result.displayName(), "=", result.value());

console.log("====================");
console.log("Final Values:");
console.log("P (result):", P.displayName(), "=", P.value());
