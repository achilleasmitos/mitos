import {
  createSimpleProposition,
  First_Implies_Second,
  rules_of_inference,
} from "./kernel.ts";

const P = createSimpleProposition(undefined, "Koko is a koala");
const Q = createSimpleProposition(false, "Koko is cuddly");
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
  `\nIf we try modus tollens now, it will throw an error because P (and hence P_Implies_Q) is undefined:\n`,
);
try {
  const result = rules_of_inference.modus_tollens(P_Implies_Q);
  console.log("Result:", result.displayName(), "=", result.value());
} catch (error) {
  console.error("Error:", (error as Error).message);
}

console.log(
  "\nWe are moving on in the proof, and find that the implication is true...\n",
);
P_Implies_Q.setValue(true);
console.log("Applying modus tollens to P and Q...");
const result = rules_of_inference.modus_tollens(P_Implies_Q);
console.log("Result:", result.displayName(), "=", result.value());

console.log("====================");
console.log("Final Values:");
console.log("P:", P.displayName(), "=", P.value());
console.log("Q:", Q.displayName(), "=", Q.value());
console.log(
  `"P_Implies_Q:"`,
  P_Implies_Q.displayName(),
  "=",
  P_Implies_Q.value(),
);
console.log("NotP (result):", result.displayName(), "=", result.value());
