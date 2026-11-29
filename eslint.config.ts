import type { Rule } from "eslint";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

const setValueScopeRule: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "restrict setValue calls to the kernel and modus_ponens_example.ts",
    },
    schema: [],
    messages: {
      restricted: "setValue may only be called inside the kernel folder.",
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        let callee = node.callee;
        if (callee.type === "ChainExpression") {
          callee = callee.expression;
        }

        if (callee.type !== "MemberExpression") {
          return;
        }

        const property = callee.property;
        const callsSetValue =
          (!callee.computed &&
            property.type === "Identifier" &&
            property.name === "setValue") ||
          (callee.computed &&
            property.type === "Literal" &&
            property.value === "setValue");

        if (callsSetValue) {
          context.report({ node, messageId: "restricted" });
        }
      },
    };
  },
};

export default tseslint.config(
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
    },
    plugins: {
      "simple-import-sort": simpleImportSort,
      "@typescript-eslint": tseslint.plugin,
      local: {
        rules: {
          "set-value-scope": setValueScopeRule,
        },
      },
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      "local/set-value-scope": "error",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "all",
          argsIgnorePattern: "^_",
          ignoreRestSiblings: false,
        },
      ],
    },
  },
  {
    files: ["kernel/**/*.ts"],
    rules: {
      "local/set-value-scope": "off",
    },
  },
);
