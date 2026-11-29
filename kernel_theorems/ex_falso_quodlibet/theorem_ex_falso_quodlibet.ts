import {
  First_Implies_Second,
  type LogicalProposition,
  type Logical_ImpliesProposition,
  Logical_Not,
  type Logical_NotProposition,
  p2_axioms,
  rules_of_inference,
} from "../../kernel/index.ts";

// Also known as: Ex Falso Quodlibet
// ~P -> (P->Q)
export const EFQ = <P extends LogicalProposition, Q extends LogicalProposition>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_NotProposition<P>,
  Logical_ImpliesProposition<P, Q>
> => {
  const notP = Logical_Not(P); // ~P
  const notQ = Logical_Not(Q); // ~Q
  const notPImplies_notQImpliesnotP = p2_axioms.Axiom1(notP, notQ); // ~P -> (~Q -> ~P)
  const notQImpliesnotP_implies_PImpliesQ = p2_axioms.Axiom3(Q, P); // (~Q -> ~P) -> (P -> Q)
  const applyA1 = p2_axioms.Axiom1(notQImpliesnotP_implies_PImpliesQ, notP); // ((~Q -> ~P) -> (P -> Q)) -> (~P -> ((~Q -> ~P) -> (P -> Q)))
  const mpOnLastTwo = rules_of_inference.modus_ponens(
    applyA1,
    notQImpliesnotP_implies_PImpliesQ,
  ); // ~P -> ((~Q -> ~P) -> (P -> Q))
  const notQImpliesnotP = First_Implies_Second(notQ, notP);
  const PImpliesQ = First_Implies_Second(P, Q);
  const veryLongToWrite = p2_axioms.Axiom2(notP, notQImpliesnotP, PImpliesQ);
  const mpOnTheTwoLongOnes = rules_of_inference.modus_ponens(
    veryLongToWrite,
    mpOnLastTwo,
  ); // (~P -> (~Q -> ~P)) -> (~P -> (P -> Q))
  const notPImplies_PImpliesQ = rules_of_inference.modus_ponens(
    mpOnTheTwoLongOnes,
    notPImplies_notQImpliesnotP,
  ); // ~P -> (P -> Q)

  return notPImplies_PImpliesQ;
};
