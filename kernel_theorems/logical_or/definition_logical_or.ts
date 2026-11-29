import {
  Logical_Not,
  First_Implies_Second,
  type LogicalProposition,
} from "../../kernel/index.ts";

export const Logical_Or = <
  P extends LogicalProposition,
  Q extends LogicalProposition,
>(
  P: P,
  Q: Q,
) => {
  return First_Implies_Second(Logical_Not(Q), P); // ~Q -> P
};

export type Logical_OrProposition<
  P extends LogicalProposition,
  Q extends LogicalProposition,
> = ReturnType<typeof Logical_Or<P, Q>>;
