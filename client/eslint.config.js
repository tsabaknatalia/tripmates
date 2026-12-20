import react from "@eslint-react/eslint-plugin";
import boundaries from "eslint-plugin-boundaries";
import jsxA11y from "eslint-plugin-jsx-a11y-x";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig } from "eslint/config";
import globals from "globals";

import { SIZE_LIMITS, createBaseConfig } from "../eslint.base.js";

const LAYERS = [
  { type: "app", pattern: "src/app" },
  { type: "pages", pattern: "src/pages/*", capture: ["slice"] },
  { type: "widgets", pattern: "src/widgets/*", capture: ["slice"] },
  { type: "features", pattern: "src/features/*", capture: ["slice"] },
  { type: "entities", pattern: "src/entities/*", capture: ["slice"] },
  { type: "shared", pattern: "src/shared/*", capture: ["segment"] },
  { type: "entry", pattern: "src" },
];

const LAYER_DEPENDENCIES = {
  entry: ["app"],
  app: ["pages", "widgets", "features", "entities", "shared"],
  pages: ["widgets", "features", "entities", "shared"],
  widgets: ["features", "entities", "shared"],
  features: ["entities", "shared"],
  entities: ["shared"],
  shared: ["shared"],
};

const PACKAGE_OWNERS = {
  axios: ["shared"],
  zustand: ["entities", "features"],
  "react-hook-form": ["features", "shared"],
  "@hookform/resolvers": ["features"],
  "@tanstack/react-query": ["app", "entities", "features", "shared"],
};

const layerPolicies = Object.entries(LAYER_DEPENDENCIES).map(([from, allowed]) => ({
  from: { element: { type: from } },
  allow: { to: { element: { types: allowed, fileInternalPath: "index.ts" } } },
}));

const packagePolicies = Object.entries(PACKAGE_OWNERS).flatMap(([source, owners]) => [
  {
    from: { element: { type: "*" } },
    disallow: { to: { module: { origin: "external", source } } },
    message: `Пакет ${source} дозволено імпортувати лише в шарах: ${owners.join(", ")}`,
  },
  {
    from: { element: { types: owners } },
    allow: { to: { module: { origin: "external", source } } },
  },
]);

export default defineConfig(
  ...createBaseConfig({ tsconfigRootDir: import.meta.dirname, functionLines: SIZE_LIMITS.componentLines, allowDefaultProject: [] }),
  react.configs["strict-type-checked"],
  reactHooks.configs.flat["recommended-latest"],
  jsxA11y.configs.strict,
  reactRefresh.configs.vite,
  {
    languageOptions: { globals: globals.browser },
    plugins: { boundaries },
    settings: {
      "boundaries/elements": LAYERS,
      "boundaries/include": ["src/**/*.{ts,tsx}"],
    },
    rules: {
      "boundaries/no-unknown-files": "error",
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          checkAllOrigins: true,
          checkUnknownLocals: true,
          message: "Порушено межі FSD: {{ from.element.types.[0] }} не може імпортувати цей модуль. Імпорт між слайсами — лише через index.ts.",
          policies: [
            { from: { element: { type: "*" } }, allow: { to: { module: { origin: ["core", "external"] } } } },
            ...packagePolicies,
            ...layerPolicies,
          ],
        },
      ],
      "check-file/filename-naming-convention": [
        "error",
        { "src/**/!(main).tsx": "PASCAL_CASE", "src/**/!(index).ts": "CAMEL_CASE" },
        { ignoreMiddleExtensions: true },
      ],
      "check-file/folder-naming-convention": [
        "error",
        {
          "src/*/": "@(app|pages|widgets|features|entities|shared)",
          "src/shared/*/": "@(api|config|lib|ui)",
          "**/": "KEBAB_CASE",
        },
      ],
      "no-restricted-properties": [
        "error",
        ...["getElementById", "querySelector", "querySelectorAll", "getElementsByClassName"].map((property) => ({
          object: "document",
          property,
          message: "Змінюйте інтерфейс через стан React, а до DOM звертайтеся через ref.",
        })),
      ],
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "default", format: ["camelCase"], leadingUnderscore: "forbid" },
        { selector: "import", format: ["camelCase", "PascalCase"] },
        { selector: "variable", format: ["camelCase", "PascalCase", "UPPER_CASE"] },
        { selector: "variable", types: ["boolean"], format: ["PascalCase"], prefix: ["is", "has", "can", "should", "was", "will"] },
        { selector: "function", format: ["camelCase", "PascalCase"] },
        { selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
        { selector: "parameter", filter: { regex: "^_$", match: true }, format: null },
        { selector: "typeLike", format: ["PascalCase"] },
        { selector: ["objectLiteralProperty", "typeProperty"], format: null },
        { selector: ["objectLiteralMethod", "typeMethod"], format: ["camelCase"] },
      ],
      "react-refresh/only-export-components": ["error", { allowConstantExport: true }],
    },
  },
  {
    files: ["src/**/*.ts"],
    rules: { "max-lines-per-function": ["error", { max: SIZE_LIMITS.functionLines, skipBlankLines: true, skipComments: true }] },
  },
  {
    files: ["src/main.tsx"],
    rules: { "no-restricted-properties": "off" },
  },
  {
    files: ["src/**/*.test.ts"],
    rules: { "max-lines-per-function": "off" },
  },
);
