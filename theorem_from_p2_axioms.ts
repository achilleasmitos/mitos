import {
  createSimpleProposition,
  First_Implies_Second,
  p2_axioms,
  rules_of_inference,
  type SimpleProposition,
  type Logical_Implies_ReturnType,
} from "./kernel.ts";

const TheoremAImpliesA = <Proposition extends SimpleProposition>(
  A: Proposition,
): Proposition => {
  const B = createSimpleProposition(undefined, "PropositionB");
  const Q = First_Implies_Second(B, A) as unknown as Proposition;
  const instanceOfAxiom1 = p2_axioms.Axiom1(A, Q);
  const instanceOfAxiom2 = p2_axioms.Axiom2(A, Q, A);
  const _AImplies_BImpliesA__Implies_AImpliesA_ =
    rules_of_inference.modus_ponens(
      instanceOfAxiom2,
      instanceOfAxiom1 as unknown as Proposition,
    );

  console.log(
    `${_AImplies_BImpliesA__Implies_AImpliesA_.displayName()}: ${_AImplies_BImpliesA__Implies_AImpliesA_.value()}`,
  );

  const anotherInstanceOfAxiom1 = p2_axioms.Axiom1(A, B);

  const AImpliesA = rules_of_inference.modus_ponens(
    _AImplies_BImpliesA__Implies_AImpliesA_ as unknown as Logical_Implies_ReturnType<Proposition>,
    anotherInstanceOfAxiom1 as unknown as Proposition,
  );
  console.log(`${AImpliesA.displayName()}: ${AImpliesA.value()}`);
  return AImpliesA;
};

const undefinedProp = createSimpleProposition(
  undefined,
  "undefinedPropositionA",
);
const falseProp = createSimpleProposition(false, "falsePropositionA");
const trueProp = createSimpleProposition(true, "truePropositionA");
console.log(TheoremAImpliesA(undefinedProp));
console.log(TheoremAImpliesA(falseProp));
console.log(TheoremAImpliesA(trueProp));
