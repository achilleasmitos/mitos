import {
  createSimpleProposition,
  First_Implies_Second,
  rules_of_inference,
} from "./kernel/index.ts";

const P = createSimpleProposition(true, "Kim is in Seoul");
const Q = createSimpleProposition(undefined, "Kim is in South Korea");
const P_Implies_Q = First_Implies_Second(P, Q);

console.log("P:", P.displayName(), "=", P.value());
console.log("Q:", Q.displayName(), "=", Q.value());
console.log(
  `"P_Implies_Q (initial):"`,
  P_Implies_Q.displayName(),
  "=",
  P_Implies_Q.value(),
);
console.log(
  `\nIf we try modus ponens now, it will throw an error because Q (and hence P_Implies_Q) is undefined:\n`,
);
try {
  const result = rules_of_inference.modus_ponens(P_Implies_Q, P);
  console.log("Result:", result.displayName(), "=", result.value());
} catch (error) {
  console.error("Error:", (error as Error).message);
}

console.log(
  `\nWe are moving on in the proof, and find that the implication is true...\n`,
);
P_Implies_Q.setValue(true);
console.log("Applying modus ponens to P and Q...");
const result = rules_of_inference.modus_ponens(P_Implies_Q, P);
console.log("Result:", result.displayName(), "=", result.value());

console.log("====================");
console.log("Final Values:");
console.log("P:", P.displayName(), "=", P.value());
console.log(
  `"P_Implies_Q:"`,
  P_Implies_Q.displayName(),
  "=",
  P_Implies_Q.value(),
);
console.log("Q (result):", Q.displayName(), "=", Q.value());
