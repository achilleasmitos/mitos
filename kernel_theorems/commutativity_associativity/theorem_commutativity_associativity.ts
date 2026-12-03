import {
  type Logical_ImpliesProposition,
  type LogicalProposition,
} from "#kernel";
import { rules_of_inference } from "#kernel";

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
): Logical_ImpliesProposition<Context, Logical_AndProposition<P, Q>> => {
  const andIntroduction = LogicalAndIntroduction(P, Q);
  const liftedIntroduction = LiftImplicationUnderContext(
    context,
    andIntroduction,
  );
  const withIntroduction = rules_of_inference.modus_ponens(
    liftedIntroduction,
    andIntroduction,
  );
  const withP = rules_of_inference.modus_ponens(
    withIntroduction,
    contextImpliesP,
  );

  return rules_of_inference.modus_ponens(withP, contextImpliesQ);
};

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

// (P && Q) -> (Q && P)
export const AndCommutativityForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_AndProposition<P, Q>,
  Logical_AndProposition<Q, P>
> => {
  const and = Logical_And(P, Q);
  const andImpliesP = LogicalAndLeftElimination(P, Q);
  const andImpliesQ = LogicalAndRightElimination(P, Q);

  return LogicalAndFromContext(and, Q, P, andImpliesQ, andImpliesP);
};

// (Q && P) -> (P && Q)
export const AndCommutativityReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_AndProposition<Q, P>,
  Logical_AndProposition<P, Q>
> => {
  const and = Logical_And(Q, P);
  const andImpliesQ = LogicalAndLeftElimination(Q, P);
  const andImpliesP = LogicalAndRightElimination(Q, P);

  return LogicalAndFromContext(and, P, Q, andImpliesP, andImpliesQ);
};

// (P || Q) -> (Q || P)
export const OrCommutativityForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_OrProposition<P, Q>,
  Logical_OrProposition<Q, P>
> => {
  const qImpliesOr = LogicalOrLeftIntroduction(Q, P);
  const pImpliesOr = LogicalOrRightIntroduction(Q, P);

  return LogicalOrFromBranches(P, Q, Logical_Or(Q, P), pImpliesOr, qImpliesOr);
};

// (Q || P) -> (P || Q)
export const OrCommutativityReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
): Logical_ImpliesProposition<
  Logical_OrProposition<Q, P>,
  Logical_OrProposition<P, Q>
> => {
  const pImpliesOr = LogicalOrLeftIntroduction(P, Q);
  const qImpliesOr = LogicalOrRightIntroduction(P, Q);

  return LogicalOrFromBranches(Q, P, Logical_Or(P, Q), qImpliesOr, pImpliesOr);
};

// ((P && Q) && R) -> (P && (Q && R))
export const AndAssociativityForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_AndProposition<Logical_AndProposition<P, Q>, R>,
  Logical_AndProposition<P, Logical_AndProposition<Q, R>>
> => {
  const innerAnd = Logical_And(P, Q);
  const context = Logical_And(innerAnd, R);
  const contextImpliesInnerAnd = LogicalAndLeftElimination(innerAnd, R);
  const contextImpliesR = LogicalAndRightElimination(innerAnd, R);
  const innerAndImpliesP = LogicalAndLeftElimination(P, Q);
  const innerAndImpliesQ = LogicalAndRightElimination(P, Q);
  const contextImpliesP = HypotheticalSyllogism(
    contextImpliesInnerAnd,
    innerAndImpliesP,
  );
  const contextImpliesQ = HypotheticalSyllogism(
    contextImpliesInnerAnd,
    innerAndImpliesQ,
  );
  const contextImpliesQAndR = LogicalAndFromContext(
    context,
    Q,
    R,
    contextImpliesQ,
    contextImpliesR,
  );

  return LogicalAndFromContext(
    context,
    P,
    Logical_And(Q, R),
    contextImpliesP,
    contextImpliesQAndR,
  );
};

// (P && (Q && R)) -> ((P && Q) && R)
export const AndAssociativityReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_AndProposition<P, Logical_AndProposition<Q, R>>,
  Logical_AndProposition<Logical_AndProposition<P, Q>, R>
> => {
  const innerAnd = Logical_And(Q, R);
  const context = Logical_And(P, innerAnd);
  const contextImpliesP = LogicalAndLeftElimination(P, innerAnd);
  const contextImpliesInnerAnd = LogicalAndRightElimination(P, innerAnd);
  const innerAndImpliesQ = LogicalAndLeftElimination(Q, R);
  const innerAndImpliesR = LogicalAndRightElimination(Q, R);
  const contextImpliesQ = HypotheticalSyllogism(
    contextImpliesInnerAnd,
    innerAndImpliesQ,
  );
  const contextImpliesR = HypotheticalSyllogism(
    contextImpliesInnerAnd,
    innerAndImpliesR,
  );
  const contextImpliesPAndQ = LogicalAndFromContext(
    context,
    P,
    Q,
    contextImpliesP,
    contextImpliesQ,
  );

  return LogicalAndFromContext(
    context,
    Logical_And(P, Q),
    R,
    contextImpliesPAndQ,
    contextImpliesR,
  );
};

// ((P || Q) || R) -> (P || (Q || R))
export const OrAssociativityForward = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_OrProposition<Logical_OrProposition<P, Q>, R>,
  Logical_OrProposition<P, Logical_OrProposition<Q, R>>
> => {
  const innerOr = Logical_Or(P, Q);
  const rightOr = Logical_Or(Q, R);
  const result = Logical_Or(P, rightOr);
  const pImpliesResult = LogicalOrLeftIntroduction(P, rightOr);
  const qImpliesRightOr = LogicalOrLeftIntroduction(Q, R);
  const qImpliesResult = HypotheticalSyllogism(
    qImpliesRightOr,
    LogicalOrRightIntroduction(P, rightOr),
  );
  const rImpliesRightOr = LogicalOrRightIntroduction(Q, R);
  const rImpliesResult = HypotheticalSyllogism(
    rImpliesRightOr,
    LogicalOrRightIntroduction(P, rightOr),
  );
  const innerOrImpliesResult = LogicalOrFromBranches(
    P,
    Q,
    result,
    pImpliesResult,
    qImpliesResult,
  );

  return LogicalOrFromBranches(
    innerOr,
    R,
    result,
    innerOrImpliesResult,
    rImpliesResult,
  );
};

// (P || (Q || R)) -> ((P || Q) || R)
export const OrAssociativityReverse = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
  R extends LogicalProposition,
>(
  P: P,
  Q: Q,
  R: R,
): Logical_ImpliesProposition<
  Logical_OrProposition<P, Logical_OrProposition<Q, R>>,
  Logical_OrProposition<Logical_OrProposition<P, Q>, R>
> => {
  const innerOr = Logical_Or(Q, R);
  const resultLeft = Logical_Or(P, Q);
  const result = Logical_Or(resultLeft, R);
  const pImpliesResultLeft = LogicalOrLeftIntroduction(P, Q);
  const pImpliesResult = HypotheticalSyllogism(
    pImpliesResultLeft,
    LogicalOrLeftIntroduction(resultLeft, R),
  );
  const qImpliesResultLeft = LogicalOrRightIntroduction(P, Q);
  const qImpliesResult = HypotheticalSyllogism(
    qImpliesResultLeft,
    LogicalOrLeftIntroduction(resultLeft, R),
  );
  const rImpliesResult = LogicalOrRightIntroduction(resultLeft, R);
  const innerOrImpliesResult = LogicalOrFromBranches(
    Q,
    R,
    result,
    qImpliesResult,
    rImpliesResult,
  );

  return LogicalOrFromBranches(
    P,
    innerOr,
    result,
    pImpliesResult,
    innerOrImpliesResult,
  );
};
