import js from "@eslint/js";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import checkFile from "eslint-plugin-check-file";
import { importX } from "eslint-plugin-import-x";
import sonarjs from "eslint-plugin-sonarjs";
import tseslint from "typescript-eslint";

export const SIZE_LIMITS = {
  functionLines: 40,
  componentLines: 80,
  fileLines: 200,
  complexity: 8,
  cognitiveComplexity: 10,
  depth: 3,
  params: 3,
  statements: 15,
  nestedCallbacks: 3,
};

const namingConvention = [
  "error",
  { selector: "default", format: ["camelCase"], leadingUnderscore: "forbid" },
  { selector: "import", format: ["camelCase", "PascalCase"] },
  { selector: "variable", format: ["camelCase", "UPPER_CASE"] },
  {
    selector: "variable",
    types: ["boolean"],
    format: ["PascalCase"],
    prefix: ["is", "has", "can", "should", "was", "will"],
  },
  { selector: "function", format: ["camelCase"] },
  { selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
  { selector: "parameter", filter: { regex: "^_$", match: true }, format: null },
  { selector: "typeLike", format: ["PascalCase"] },
  { selector: "enumMember", format: ["PascalCase"] },
  { selector: ["objectLiteralProperty", "typeProperty"], format: null },
  { selector: ["objectLiteralMethod", "typeMethod"], format: ["camelCase"] },
];

const sizeRules = (functionLines) => ({
  "max-lines": ["error", { max: SIZE_LIMITS.fileLines, skipBlankLines: true, skipComments: true }],
  "max-lines-per-function": ["error", { max: functionLines, skipBlankLines: true, skipComments: true }],
  complexity: ["error", SIZE_LIMITS.complexity],
  "max-depth": ["error", SIZE_LIMITS.depth],
  "max-params": ["error", SIZE_LIMITS.params],
  "max-statements": ["error", SIZE_LIMITS.statements],
  "max-nested-callbacks": ["error", SIZE_LIMITS.nestedCallbacks],
  "sonarjs/cognitive-complexity": ["error", SIZE_LIMITS.cognitiveComplexity],
});

export function createBaseConfig({ tsconfigRootDir, functionLines = SIZE_LIMITS.functionLines, allowDefaultProject = ["*.config.ts"] }) {
  return [
    { ignores: ["dist/**", "coverage/**", "eslint.config.js"] },
    js.configs.recommended,
    ...tseslint.configs.strictTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
    comments.recommended,
    {
      languageOptions: {
        parserOptions: {
          projectService: { allowDefaultProject: allowDefaultProject },
          tsconfigRootDir,
        },
      },
      plugins: {
        "import-x": importX,
        "check-file": checkFile,
        sonarjs,
      },
      settings: {
        "import-x/resolver-next": [createTypeScriptImportResolver({ alwaysTryTypes: true })],
        "import/resolver": { typescript: { alwaysTryTypes: true } },
      },
      linterOptions: { reportUnusedDisableDirectives: "error" },
      rules: {
        ...sizeRules(functionLines),
        "@typescript-eslint/naming-convention": namingConvention,
        "@typescript-eslint/no-explicit-any": "error",
        "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_$" }],
        "@typescript-eslint/consistent-type-imports": "error",
        "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
        "@typescript-eslint/explicit-module-boundary-types": "off",
        "@typescript-eslint/switch-exhaustiveness-check": "error",
        "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
        "@typescript-eslint/no-magic-numbers": "off",
        "@eslint-community/eslint-comments/require-description": ["error", { ignore: [] }],
        "@eslint-community/eslint-comments/no-unlimited-disable": "error",
        "import-x/no-cycle": "error",
        "import-x/no-self-import": "error",
        "import-x/no-duplicates": "error",
        "import-x/no-useless-path-segments": "error",
        "import-x/no-default-export": "error",
        "import-x/first": "error",
        "import-x/newline-after-import": "error",
        "import-x/order": [
          "error",
          {
            groups: ["builtin", "external", "internal", "parent", "sibling", "index", "type"],
            "newlines-between": "always",
            alphabetize: { order: "asc", caseInsensitive: true },
          },
        ],
        "no-restricted-imports": [
          "error",
          { patterns: [{ group: ["../../*"], message: "Глибокі відносні імпорти заборонені: імпортуйте через публічний API шару." }] },
        ],
        "sonarjs/no-identical-functions": "error",
        "sonarjs/no-collapsible-if": "error",
        "sonarjs/no-inverted-boolean-check": "error",
        "check-file/folder-naming-convention": ["error", { "**/": "KEBAB_CASE" }],
        "no-console": "error",
        "no-param-reassign": ["error", { props: true, ignorePropertyModificationsFor: ["res"] }],
        "no-nested-ternary": "error",
        "no-else-return": ["error", { allowElseIf: false }],
        "prefer-template": "error",
        "object-shorthand": "error",
        eqeqeq: ["error", "always"],
        curly: ["error", "all"],
        "func-style": ["error", "declaration", { allowArrowFunctions: true }],
      },
    },
    {
      files: ["*.config.ts"],
      rules: { "import-x/no-default-export": "off" },
    },
  ];
}
