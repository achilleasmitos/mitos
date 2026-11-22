import {
  createSimpleProposition,
  First_Implies_Second,
  rules_of_inference,
} from "./kernel.ts";

const P = createSimpleProposition(undefined, "Leo is a lion");
const Q = createSimpleProposition(undefined, "Leo roars");
const R = createSimpleProposition(undefined, "Leo is fierce");
const P_Implies_Q = First_Implies_Second(P, Q);
const Q_Implies_R = First_Implies_Second(Q, R);

console.log("P:", P.displayName(), "=", P.value());
console.log("Q:", Q.displayName(), "=", Q.value());
console.log("R:", R.displayName(), "=", R.value());
console.log(
  `"P_Implies_Q (initial):"`,
  P_Implies_Q.displayName(),
  "=",
  P_Implies_Q.value(),
);
console.log(
  `"Q_Implies_R (initial):"`,
  Q_Implies_R.displayName(),
  "=",
  Q_Implies_R.value(),
);
console.log(
  `\nIf we try hypothetical syllogism now, it will throw an error because P (and hence P_Implies_Q) is undefined:\n`,
);
try {
  const result = rules_of_inference.hypothetical_syllogism(
    P_Implies_Q,
    Q_Implies_R,
  );
  console.log("Result:", result.displayName(), "=", result.value());
} catch (error) {
  console.error("Error:", (error as Error).message);
}

console.log(
  `\nWe are moving on in the proof, and find that the first implication is true...\n`,
);
P_Implies_Q.setValue(true);

console.log(
  `\nIf we try hypothetical syllogism now, it will throw an error because Q (and hence Q_Implies_R) is still undefined:\n`,
);
try {
  const result = rules_of_inference.hypothetical_syllogism(
    P_Implies_Q,
    Q_Implies_R,
  );
  console.log("Result:", result.displayName(), "=", result.value());
} catch (error) {
  console.error("Error:", (error as Error).message);
}

console.log(
  `\nWe are moving on in the proof, and find that the second implication is also true...\n`,
);
Q_Implies_R.setValue(true);

console.log(
  "Applying hypothetical syllogism to P_Implies_Q and Q_Implies_R...",
);
const result = rules_of_inference.hypothetical_syllogism(
  P_Implies_Q,
  Q_Implies_R,
);
console.log("Result:", result.displayName(), "=", result.value());

console.log("====================");
console.log("Final Values:");
console.log("P:", P.displayName(), "=", P.value());
console.log("Q:", Q.displayName(), "=", Q.value());
console.log("R:", R.displayName(), "=", R.value());
console.log(
  `"P_Implies_Q:"`,
  P_Implies_Q.displayName(),
  "=",
  P_Implies_Q.value(),
);
console.log(
  `"Q_Implies_R:"`,
  Q_Implies_R.displayName(),
  "=",
  Q_Implies_R.value(),
);
console.log(
  `"P_Implies_R (result):"`,
  result.displayName(),
  "=",
  result.value(),
);
