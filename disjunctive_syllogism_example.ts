import {
  createSimpleProposition,
  Logical_Not,
  Logical_Or,
  rules_of_inference,
} from "./kernel.ts";

const P = createSimpleProposition(false, "The book is on the shelf");
const Q = createSimpleProposition(undefined, "The book is on the table");
const P_Or_Q = Logical_Or(P, Q);

console.log("P:", P.displayName(), "=", P.value());
console.log("Q:", Q.displayName(), "=", Q.value());
console.log(`"P_Or_Q (initial):"`, P_Or_Q.displayName(), "=", P_Or_Q.value());
console.log(
  `\nIf we try disjunctive syllogism now, it will throw an error because both P and Q are undefined:\n`,
);
try {
  const result = rules_of_inference.disjunctive_syllogism(P_Or_Q);
  console.log("Result:", result.displayName(), "=", result.value());
} catch (error) {
  console.error("Error:", (error as Error).message);
}

console.log(
  `\nWe are moving on in the proof, and find that the or-condition is true...\n`,
);
P_Or_Q.setValue(true);

console.log("Applying disjunctive syllogism to P_Or_Q...");
const result = rules_of_inference.disjunctive_syllogism(P_Or_Q);
console.log("Result:", result.displayName(), "=", result.value());

console.log("====================");
console.log("Final Values:");
console.log("P:", P.displayName(), "=", P.value());
console.log(`"P_Or_Q:"`, P_Or_Q.displayName(), "=", P_Or_Q.value());
console.log("Q (result):", Q.displayName(), "=", Q.value());
