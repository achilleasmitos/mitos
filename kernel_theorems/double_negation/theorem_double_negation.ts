import {
  First_Implies_Second,
  Logical_Not,
  type Logical_NotProposition,
  p2_axioms,
  rules_of_inference,
  type Logical_ImpliesProposition,
  type LogicalProposition,
} from "../../kernel/index.ts";
import { EFQ } from "../ex_falso_quodlibet/theorem_ex_falso_quodlibet.ts";
import { AImpliesA } from "../theorem_a_implies_a/theorem_a_implies_a.ts";

// ~~P -> P
export const DoubleNegationElimination = <P extends LogicalProposition>(
  P: P,
): Logical_ImpliesProposition<
  Logical_NotProposition<Logical_NotProposition<P>>,
  P
> => {
  const notP = Logical_Not(P); // ~P
  const doubleNotP = Logical_Not(Logical_Not(P)); // ~~P
  const tripleNotP = Logical_Not(Logical_Not(Logical_Not(P)));
  const doubleNegationImplies_NegationImpliesTripleNegation = EFQ(
    notP,
    tripleNotP,
  ); // ~~P -> (~P -> ~~~P)
  const negationImpliesTripleNegation_Implies_DoubleNegationImpliesP =
    p2_axioms.Axiom3(P, doubleNotP); // (~P -> ~~~P) -> (~~P -> P)
  const long1 = p2_axioms.Axiom1(
    negationImpliesTripleNegation_Implies_DoubleNegationImpliesP,
    doubleNotP,
  );
  const mpOnLastTwo = rules_of_inference.modus_ponens(
    long1,
    negationImpliesTripleNegation_Implies_DoubleNegationImpliesP,
  ); // ~~P -> ((~P -> ~~~P) -> (~~P -> P))
  const negationImpliesTripleNegation = First_Implies_Second(notP, tripleNotP); // ~P -> ~~~P
  const doubleNegationImpliesP = First_Implies_Second(doubleNotP, P); // ~~P -> P
  const long2 = p2_axioms.Axiom2(
    doubleNotP,
    negationImpliesTripleNegation,
    doubleNegationImpliesP,
  );
  const anotherMP = rules_of_inference.modus_ponens(long2, mpOnLastTwo);
  const doubleNegImplies_DoubleNegImpliesP = rules_of_inference.modus_ponens(
    anotherMP,
    doubleNegationImplies_NegationImpliesTripleNegation,
  ); // ~~P -> (~~P -> P)
  const againAxiom2 = p2_axioms.Axiom2(doubleNotP, doubleNotP, P);
  const doubleNegImpliesDoubleNeg_Implies_DoubleNegImpliesA =
    rules_of_inference.modus_ponens(
      againAxiom2,
      doubleNegImplies_DoubleNegImpliesP,
    ); // (~~P -> ~~P) -> (~~P -> P)
  const doubleNegImpliesDoubleNeg = AImpliesA(doubleNotP); // ~~P -> ~~P
  const doubleNegImpliesP = rules_of_inference.modus_ponens(
    doubleNegImpliesDoubleNeg_Implies_DoubleNegImpliesA,
    doubleNegImpliesDoubleNeg,
  ); // ~~P -> P

  return doubleNegImpliesP;
};

// P -> ~~P
export const DoubleNegationIntroduction = <P extends LogicalProposition>(
  P: P,
): Logical_ImpliesProposition<
  P,
  Logical_NotProposition<Logical_NotProposition<P>>
> => {
  const notP = Logical_Not(P); // ~P
  const tripleNegImpliesNeg = DoubleNegationElimination(notP); // ~~~P -> ~P
  const doubleNotP = Logical_Not(Logical_Not(P)); // ~~P
  const tripleNegImpliesNeg_Implies_Result = p2_axioms.Axiom3(doubleNotP, P); // (~~~P -> ~P) -> (P -> ~~P)
  const doubleNegationIntroduction = rules_of_inference.modus_ponens(
    tripleNegImpliesNeg_Implies_Result,
    tripleNegImpliesNeg,
  ); // P -> ~~P

  return doubleNegationIntroduction;
};
