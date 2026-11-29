import {
  First_Implies_Second,
  Logical_Not,
  type LogicalProposition,
} from "../../kernel";

export const Logical_And = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
) => {
  return Logical_Not(First_Implies_Second(P, Logical_Not(Q))); // ~(P -> ~Q)
};

export type Logical_AndProposition<
  P extends LogicalProposition,
  Q extends LogicalProposition,
> = ReturnType<typeof Logical_And<P, Q>>;
