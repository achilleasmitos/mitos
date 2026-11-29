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

const noTypeScriptImportExtensionsRule: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: {
      description: "disallow TypeScript file extensions in import specifiers",
    },
    fixable: "code",
    schema: [],
    messages: {
      restricted:
        'Remove the ".ts" extension from this import or export specifier.',
    },
  },
  create(context) {
    const reportSpecifier = (source: { value?: unknown }) => {
      if (typeof source.value !== "string" || !source.value.endsWith(".ts")) {
        return;
      }

      const sourceCode = context.sourceCode;
      const original = sourceCode.getText(source as never);
      const replacement = original.replace(/\.ts(?=["'])/, "");

      context.report({
        node: source as never,
        messageId: "restricted",
        fix: (fixer) => fixer.replaceText(source as never, replacement),
      });
    };

    return {
      ImportDeclaration(node) {
        reportSpecifier(node.source);
      },
      ExportNamedDeclaration(node) {
        if (node.source) {
          reportSpecifier(node.source);
        }
      },
      ExportAllDeclaration(node) {
        reportSpecifier(node.source);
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
          "no-ts-import-extensions": noTypeScriptImportExtensionsRule,
        },
      },
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      "local/set-value-scope": "error",
      "local/no-ts-import-extensions": "error",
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
