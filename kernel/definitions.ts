export type PropositionBase = {
  value: () => boolean | undefined;
  displayName: () => string;
  setValue: (value: boolean | undefined) => void;
};

export interface Logical_SimpleProposition extends PropositionBase {
  readonly _kind: "simple";
}

export interface Logical_NotProposition<
  P extends LogicalProposition = LogicalProposition,
> extends PropositionBase {
  readonly _kind: "not";
  first: P;
}

export interface Logical_ImpliesProposition<
  P extends LogicalProposition = LogicalProposition,
  Q extends LogicalProposition = LogicalProposition,
> extends PropositionBase {
  readonly _kind: "implies";
  first: P;
  second: Q;
}

export type LogicalProposition =
  | Logical_SimpleProposition
  | Logical_NotProposition
  | Logical_ImpliesProposition;
