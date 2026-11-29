import {
  createSimpleProposition,
  First_Implies_Second,
  p2_axioms,
  rules_of_inference,
  type Logical_ImpliesProposition,
  type LogicalProposition,
} from "../../kernel/index.ts";

// Also known as: Identity
// A -> A
export const AImpliesA = <A extends LogicalProposition>(
  A: A,
): Logical_ImpliesProposition<A, A> => {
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
