import {
  createSimpleProposition,
  First_Implies_Second,
  p2_axioms,
  rules_of_inference,
  type Logical_ImpliesProposition,
  type LogicalProposition,
} from "./kernel/kernel.ts";

const TheoremAImpliesA = (
  A: LogicalProposition,
): Logical_ImpliesProposition => {
  const B = createSimpleProposition(undefined, "PropositionB");
  const Q = First_Implies_Second(B, A);
  const instanceOfAxiom1 = p2_axioms.Axiom1(A, Q); // A -> ((B -> A) -> A)
  const instanceOfAxiom2 = p2_axioms.Axiom2(A, Q, A); // (A -> ((B -> A) -> A)) -> ((A -> (B -> A)) -> (A -> A))
  const _AImplies_BImpliesA__Implies_AImpliesA_ =
    rules_of_inference.modus_ponens<
      typeof instanceOfAxiom2.first,
      typeof instanceOfAxiom2.second
    >(instanceOfAxiom2, instanceOfAxiom1); // (A -> (B -> A)) -> (A -> A)

  const anotherInstanceOfAxiom1 = p2_axioms.Axiom1(A, B); // A -> (B -> A)

  const AImpliesA = rules_of_inference.modus_ponens(
    _AImplies_BImpliesA__Implies_AImpliesA_,
    anotherInstanceOfAxiom1,
  ); // A -> A
  return AImpliesA;
};

const check = () => {
  console.log(
    "TheoremAImpliesA is correct if its result's value is true for any proposition as its input.",
  );
  console.log(
    "We check all the possible combinations of values for the input propositions:",
  );
  const undefinedProp = createSimpleProposition(
    undefined,
    "undefinedPropositionA",
  );
  console.log(
    `TheoremAImpliesA(undefinedProp): ${TheoremAImpliesA(undefinedProp).value()}`,
  );
  const falseProp = createSimpleProposition(false, "falsePropositionA");
  console.log(
    `TheoremAImpliesA(falseProp): ${TheoremAImpliesA(falseProp).value()}`,
  );
  const trueProp = createSimpleProposition(true, "truePropositionA");
  console.log(
    `TheoremAImpliesA(trueProp): ${TheoremAImpliesA(trueProp).value()}`,
  );
};

check();
