# mittos

`mittos` is an experimental, zero-dependencies TypeScript project for representing propositions
and constructing propositional-logic proofs. It is currently in alpha, so its
API and behavior may change.

## Features

- Simple, negated, and implication propositions
- Modus ponens
- Propositional axioms and derived theorems

## Example

```ts
import {
  createSimpleProposition,
  First_Implies_Second,
  rules_of_inference,
} from "./kernel";

const P = createSimpleProposition(true, "P");
const Q = createSimpleProposition(undefined, "Q");
const PImpliesQ = First_Implies_Second(P, Q);

PImpliesQ.setValue(true);
const result = rules_of_inference.modus_ponens(PImpliesQ, P);

console.log(result.value()); // true
```

An `undefined` proposition value represents a proposition whose truth value has
not been established yet. `setValue` can be used to assign a value.

## Development

Requires Node.js and npm.

```sh
npm install
npm run ci
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.

## License

MIT. See [LICENSE](./LICENSE).
