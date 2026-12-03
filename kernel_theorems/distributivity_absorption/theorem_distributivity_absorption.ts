import {
  First_Implies_Second,
  type Logical_ImpliesProposition,
  type LogicalProposition,
  p2_axioms,
  rules_of_inference,
} from "#kernel";

import { HypotheticalSyllogism } from "../hypothetical_syllogism/theorem_hypothetical_syllogism";
import { LiftImplicationUnderContext } from "../lift_implication_under_context/theorem_lift_implication_under_context";
import {
  Logical_And,
  type Logical_AndProposition,
} from "../logical_and/definition_logical_and";
import {
  LogicalAndIntroduction,
  LogicalAndLeftElimination,
  LogicalAndRightElimination,
} from "../logical_and/theorem_logical_and_properties";
import {
  Logical_Or,
  type Logical_OrProposition,
} from "../logical_or/definition_logical_or";
import {
  LogicalOrElimination,
  LogicalOrLeftIntroduction,
  LogicalOrRightIntroduction,
} from "../logical_or/theorem_logical_or_properties";
import {
  Prefixing,
  Suffixing,
} from "../prefixing_and_suffixing/theorem_prefixing_and_suffixing";
import { AImpliesA } from "../theorem_a_implies_a/theorem_a_implies_a";

const ApplyUnderContext = <
  Context extends LogicalProposition,
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  context: Context,
  pImpliesQImpliesR: Logical_ImpliesProposition<
    P,
    Logical_ImpliesProposition<Q, R>
  >,
  contextImpliesP: Logical_ImpliesProposition<Context, P>,
  contextImpliesQ: Logical_ImpliesProposition<Context, Q>,
): Logical_ImpliesProposition<Context, R> => {
  const liftedImplication = LiftImplicationUnderContext(
    context,
    pImpliesQImpliesR,
  );
  const withImplication = rules_of_inference.modus_ponens(
    liftedImplication,
    pImpliesQImpliesR,
  );
  const withP = rules_of_inference.modus_ponens(
    withImplication,
    contextImpliesP,
  );

  return rules_of_inference.modus_ponens(withP, contextImpliesQ);
};

const LogicalAndFromContext = <
  Context extends LogicalProposition,
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  context: Context,
  P: P,
  Q: Q,
  contextImpliesP: Logical_ImpliesProposition<Context, P>,
  contextImpliesQ: Logical_ImpliesProposition<Context, Q>,
): Logical_ImpliesProposition<Context, Logical_AndProposition<P, Q>> =>
  ApplyUnderContext(
    context,
    LogicalAndIntroduction(P, Q),
    contextImpliesP,
    contextImpliesQ,
  );

const LogicalOrFromBranches = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  Result extends LogicalProposition,
>(
  P: P,
  Q: Q,
  result: Result,
  pImpliesResult: Logical_ImpliesProposition<P, Result>,
  qImpliesResult: Logical_ImpliesProposition<Q, Result>,
): Logical_ImpliesProposition<Logical_OrProposition<P, Q>, Result> => {
  const orElimination = LogicalOrElimination(P, Q, result);
  const withP = rules_of_inference.modus_ponens(orElimination, pImpliesResult);

  return rules_of_inference.modus_ponens(withP, qImpliesResult);
};

const ConsequenceUnderLeadingAntecedent = <
  Context extends LogicalProposition,
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  context: Context,
  P: P,
  Q: Q,
  R: R,
  contextImpliesPImpliesQ: Logical_ImpliesProposition<
    Context,
    Logical_ImpliesProposition<P, Q>
  >,
  qImpliesR: Logical_ImpliesProposition<Q, R>,
): Logical_ImpliesProposition<Context, Logical_ImpliesProposition<P, R>> => {
  const suffixing = Suffixing(P, Q, R);
  const liftedSuffixing = LiftImplicationUnderContext(context, suffixing);
  const contextImpliesQImpliesR = LiftTheoremUnderContext(context, qImpliesR);
  const withSuffixing = rules_of_inference.modus_ponens(
    liftedSuffixing,
    suffixing,
  );
  const withPImpliesQ = rules_of_inference.modus_ponens(
    withSuffixing,
    contextImpliesPImpliesQ,
  );

  return rules_of_inference.modus_ponens(
    withPImpliesQ,
    contextImpliesQImpliesR,
  );
};

const LiftTheoremUnderContext = <
  Context extends LogicalProposition,
  Proposition extends LogicalProposition,
>(
  context: Context,
  proposition: Proposition,
): Logical_ImpliesProposition<Context, Proposition> =>
  rules_of_inference.modus_ponens(
    p2_axioms.Axiom1(proposition, context),
    proposition,
  );

const ExchangeAntecedents = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
  pImpliesQImpliesR: Logical_ImpliesProposition<
    P,
    Logical_ImpliesProposition<Q, R>
  >,
): Logical_ImpliesProposition<Q, Logical_ImpliesProposition<P, R>> => {
  const context = Logical_And(Q, P);
  const contextImpliesP = LogicalAndRightElimination(Q, P);
  const contextImpliesQ = LogicalAndLeftElimination(Q, P);
  const contextImpliesR = ApplyUnderContext(
    context,
    pImpliesQImpliesR,
    contextImpliesP,
    contextImpliesQ,
  );

  return ConsequenceUnderLeadingAntecedent(
    Q,
    P,
    context,
    R,
    LogicalAndIntroduction(Q, P),
    contextImpliesR,
  );
};

// (P && (Q || R)) -> ((P && Q) || (P && R))
export const AndOverOrDistributivityForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_AndProposition<P, Logical_OrProposition<Q, R>>,
  Logical_OrProposition<
    Logical_AndProposition<P, Q>,
    Logical_AndProposition<P, R>
  >
> => {
  const or = Logical_Or(Q, R);
  const context = Logical_And(P, or);
  const targetLeft = Logical_And(P, Q);
  const targetRight = Logical_And(P, R);
  const target = Logical_Or(targetLeft, targetRight);
  const contextImpliesP = LogicalAndLeftElimination(P, or);
  const contextImpliesOr = LogicalAndRightElimination(P, or);
  const leftAndToTarget = LogicalOrLeftIntroduction(targetLeft, targetRight);
  const rightAndToTarget = LogicalOrRightIntroduction(targetLeft, targetRight);
  const pImpliesQImpliesTarget = ConsequenceUnderLeadingAntecedent(
    P,
    Q,
    targetLeft,
    target,
    LogicalAndIntroduction(P, Q),
    leftAndToTarget,
  );
  const pImpliesRImpliesTarget = ConsequenceUnderLeadingAntecedent(
    P,
    R,
    targetRight,
    target,
    LogicalAndIntroduction(P, R),
    rightAndToTarget,
  );
  const pImpliesOrImpliesTarget = ApplyUnderContext(
    P,
    LogicalOrElimination(Q, R, target),
    pImpliesQImpliesTarget,
    pImpliesRImpliesTarget,
  );

  return ApplyUnderContext(
    context,
    pImpliesOrImpliesTarget,
    contextImpliesP,
    contextImpliesOr,
  );
};

// ((P && Q) || (P && R)) -> (P && (Q || R))
export const AndOverOrDistributivityReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_OrProposition<
    Logical_AndProposition<P, Q>,
    Logical_AndProposition<P, R>
  >,
  Logical_AndProposition<P, Logical_OrProposition<Q, R>>
> => {
  const target = Logical_And(P, Logical_Or(Q, R));
  const targetLeft = Logical_And(P, Q);
  const targetRight = Logical_And(P, R);
  const leftImpliesP = LogicalAndLeftElimination(P, Q);
  const leftImpliesQ = LogicalAndRightElimination(P, Q);
  const leftImpliesOr = HypotheticalSyllogism(
    leftImpliesQ,
    LogicalOrLeftIntroduction(Q, R),
  );
  const leftImpliesTarget = LogicalAndFromContext(
    targetLeft,
    P,
    Logical_Or(Q, R),
    leftImpliesP,
    leftImpliesOr,
  );
  const rightImpliesP = LogicalAndLeftElimination(P, R);
  const rightImpliesR = LogicalAndRightElimination(P, R);
  const rightImpliesOr = HypotheticalSyllogism(
    rightImpliesR,
    LogicalOrRightIntroduction(Q, R),
  );
  const rightImpliesTarget = LogicalAndFromContext(
    targetRight,
    P,
    Logical_Or(Q, R),
    rightImpliesP,
    rightImpliesOr,
  );

  return LogicalOrFromBranches(
    targetLeft,
    targetRight,
    target,
    leftImpliesTarget,
    rightImpliesTarget,
  );
};

// (P || (Q && R)) -> ((P || Q) && (P || R))
export const OrOverAndDistributivityForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_OrProposition<P, Logical_AndProposition<Q, R>>,
  Logical_AndProposition<
    Logical_OrProposition<P, Q>,
    Logical_OrProposition<P, R>
  >
> => {
  const innerAnd = Logical_And(Q, R);
  const targetLeft = Logical_Or(P, Q);
  const targetRight = Logical_Or(P, R);
  const target = Logical_And(targetLeft, targetRight);
  const pImpliesLeft = LogicalOrLeftIntroduction(P, Q);
  const pImpliesRight = LogicalOrLeftIntroduction(P, R);
  const pImpliesTarget = LogicalAndFromContext(
    P,
    targetLeft,
    targetRight,
    pImpliesLeft,
    pImpliesRight,
  );
  const andImpliesQ = LogicalAndLeftElimination(Q, R);
  const andImpliesR = LogicalAndRightElimination(Q, R);
  const andImpliesLeft = HypotheticalSyllogism(
    andImpliesQ,
    LogicalOrRightIntroduction(P, Q),
  );
  const andImpliesRight = HypotheticalSyllogism(
    andImpliesR,
    LogicalOrRightIntroduction(P, R),
  );
  const andImpliesTarget = LogicalAndFromContext(
    innerAnd,
    targetLeft,
    targetRight,
    andImpliesLeft,
    andImpliesRight,
  );

  return LogicalOrFromBranches(
    P,
    innerAnd,
    target,
    pImpliesTarget,
    andImpliesTarget,
  );
};

// ((P || Q) && (P || R)) -> (P || (Q && R))
export const OrOverAndDistributivityReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_AndProposition<
    Logical_OrProposition<P, Q>,
    Logical_OrProposition<P, R>
  >,
  Logical_OrProposition<P, Logical_AndProposition<Q, R>>
> => {
  const sourceLeft = Logical_Or(P, Q);
  const sourceRight = Logical_Or(P, R);
  const context = Logical_And(sourceLeft, sourceRight);
  const targetAnd = Logical_And(Q, R);
  const target = Logical_Or(P, targetAnd);
  const contextImpliesLeft = LogicalAndLeftElimination(sourceLeft, sourceRight);
  const contextImpliesRight = LogicalAndRightElimination(
    sourceLeft,
    sourceRight,
  );
  const pImpliesTarget = LogicalOrLeftIntroduction(P, targetAnd);
  const targetImpliesQImpliesTarget = p2_axioms.Axiom1(target, Q);
  const prefixing = Prefixing(P, target, First_Implies_Second(Q, target));
  const afterPrefixing = rules_of_inference.modus_ponens(
    prefixing,
    targetImpliesQImpliesTarget,
  );
  const pImpliesQImpliesTarget = rules_of_inference.modus_ponens(
    afterPrefixing,
    pImpliesTarget,
  );
  const qImpliesRightAnd = ConsequenceUnderLeadingAntecedent(
    Q,
    R,
    Logical_And(Q, R),
    target,
    LogicalAndIntroduction(Q, R),
    LogicalOrRightIntroduction(P, targetAnd),
  );
  const rImpliesQImpliesTarget = ExchangeAntecedents(
    Q,
    R,
    target,
    qImpliesRightAnd,
  );
  const rightOrImpliesQImpliesTarget = LogicalOrFromBranches(
    P,
    R,
    First_Implies_Second(Q, target),
    pImpliesQImpliesTarget,
    rImpliesQImpliesTarget,
  );
  const contextImpliesQImpliesTarget = HypotheticalSyllogism(
    contextImpliesRight,
    rightOrImpliesQImpliesTarget,
  );
  const contextImpliesPImpliesTarget = LiftTheoremUnderContext(
    context,
    pImpliesTarget,
  );
  const contextImpliesLeftImpliesTarget = ApplyUnderContext(
    context,
    LogicalOrElimination(P, Q, target),
    contextImpliesPImpliesTarget,
    contextImpliesQImpliesTarget,
  );

  const applyOrElimination = p2_axioms.Axiom2(context, sourceLeft, target);
  const withImplication = rules_of_inference.modus_ponens(
    applyOrElimination,
    contextImpliesLeftImpliesTarget,
  );

  return rules_of_inference.modus_ponens(withImplication, contextImpliesLeft);
};

// (P && (P || Q)) -> P
export const AndAbsorptionForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_AndProposition<P, Logical_OrProposition<P, Q>>,
  P
> => LogicalAndLeftElimination(P, Logical_Or(P, Q));

// P -> (P && (P || Q))
export const AndAbsorptionReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  P,
  Logical_AndProposition<P, Logical_OrProposition<P, Q>>
> =>
  LogicalAndFromContext(
    P,
    P,
    Logical_Or(P, Q),
    AImpliesA(P),
    LogicalOrLeftIntroduction(P, Q),
  );

// (P || (P && Q)) -> P
export const OrAbsorptionForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_OrProposition<P, Logical_AndProposition<P, Q>>,
  P
> =>
  LogicalOrFromBranches(
    P,
    Logical_And(P, Q),
    P,
    AImpliesA(P),
    LogicalAndLeftElimination(P, Q),
  );

// P -> (P || (P && Q))
export const OrAbsorptionReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  P,
  Logical_OrProposition<P, Logical_AndProposition<P, Q>>
> => LogicalOrLeftIntroduction(P, Logical_And(P, Q));
