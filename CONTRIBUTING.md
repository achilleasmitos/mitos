# Contributing

Thanks for your interest in contributing to `mittos`! The project is
experimental and in alpha, so proposals that improve correctness, clarity, and
the usability of its propositional-logic APIs are welcome.

## Getting started

You need Node.js and npm. Clone the repository, then install the locked
dependencies:

```sh
npm ci
```

## Before submitting

Run the full local CI suite before opening a pull request:

```sh
npm run ci
```

GitHub Actions runs these same checks for pushes and pull requests.
All checks must pass for CI to succeed. The individual commands
(`npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm test`)
are also available when you only need to run one check.

## Changes and pull requests

- Keep changes focused and consistent with the existing TypeScript patterns.
- Use `#kernel` and `#testing/helpers` for imports from project-root modules.
- Add or update tests when changing behavior.
- Update the README or other documentation when a change affects how the
  project is used.
- Describe the motivation and behavior of your change in the pull request.
- Include relevant test results and note any limitations or follow-up work.
