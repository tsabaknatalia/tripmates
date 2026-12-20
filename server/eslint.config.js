import boundaries from "eslint-plugin-boundaries";
import { defineConfig } from "eslint/config";
import globals from "globals";

import { createBaseConfig } from "../eslint.base.js";

const LAYERS = [
  { type: "route", pattern: "src/routes" },
  { type: "controller", pattern: "src/controllers" },
  { type: "service", pattern: "src/services" },
  { type: "repository", pattern: "src/repositories" },
  { type: "domain", pattern: "src/domain" },
  { type: "middleware", pattern: "src/middleware" },
  { type: "http", pattern: "src/http" },
  { type: "security", pattern: "src/security" },
  { type: "db", pattern: "src/db" },
  { type: "generated", pattern: "src/generated" },
  { type: "errors", pattern: "src/errors" },
  { type: "config", pattern: "src/config" },
  { type: "app", pattern: "src" },
];

const LAYER_DEPENDENCIES = {
  app: ["route", "middleware", "http", "config", "db", "errors"],
  route: ["controller", "middleware"],
  controller: ["service", "http"],
  middleware: ["http", "security", "errors", "config"],
  http: ["errors"],
  service: ["repository", "domain", "security", "errors"],
  repository: ["db", "generated", "errors"],
  db: ["generated", "config"],
  security: ["config"],
  domain: [],
  errors: [],
  config: [],
  generated: [],
};

const PACKAGE_OWNERS = {
  express: ["app", "route", "controller", "middleware", "http"],
  cors: ["app"],
  helmet: ["app"],
  "express-rate-limit": ["middleware"],
  zod: ["http", "config"],
  bcryptjs: ["security"],
  jsonwebtoken: ["security"],
  "@prisma/adapter-pg": ["db"],
  "@prisma/client": ["db", "generated"],
};

const layerPolicies = Object.entries(LAYER_DEPENDENCIES).map(([from, allowed]) => ({
  from: { element: { type: from } },
  allow: { to: { element: { types: allowed } } },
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

const layerFileNames = {
  "src/routes/*.ts": "@(index|+([a-z-]).routes)",
  "src/controllers/*.ts": "+([a-z-]).controller",
  "src/services/*.ts": "+([a-z-]).service",
  "src/repositories/*.ts": "+([a-z-]).@(repository|mapper)",
  "src/!(routes|controllers|services|repositories|generated)/**/*.ts": "KEBAB_CASE",
  "src/*.ts": "KEBAB_CASE",
  "tests/**/*.ts": "+([a-z-]).test",
  "prisma/*.ts": "KEBAB_CASE",
};

export default defineConfig(
  { ignores: ["src/generated/**"] },
  ...createBaseConfig({ tsconfigRootDir: import.meta.dirname }),
  {
    languageOptions: { globals: globals.node },
    plugins: { boundaries },
    settings: {
      "boundaries/elements": LAYERS,
      "boundaries/include": ["src/**/*.ts"],
    },
    rules: {
      "boundaries/no-unknown-files": "error",
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          checkAllOrigins: true,
          checkUnknownLocals: true,
          policies: [
            { from: { element: { type: "*" } }, allow: { to: { module: { origin: ["core", "external"] } } } },
            ...packagePolicies,
            ...layerPolicies,
            {
              from: { element: { types: ["service"] } },
              disallow: { to: { element: { type: "repository", fileInternalPath: "*.mapper.ts" } } },
              message: "Сервіси працюють з контрактами, мапери БД доступні лише репозиторіям.",
            },
          ],
        },
      ],
      "check-file/filename-naming-convention": ["error", layerFileNames, { ignoreMiddleExtensions: false }],
      "check-file/folder-naming-convention": [
        "error",
        {
          "src/*/": "@(routes|controllers|services|repositories|domain|middleware|http|security|db|generated|errors|config)",
          "**/": "KEBAB_CASE",
        },
      ],
      "no-restricted-properties": [
        "error",
        { object: "process", property: "env", message: "Змінні оточення читаються лише в src/config/env.ts." },
      ],
    },
  },
  {
    files: ["src/config/env.ts", "prisma.config.ts", "prisma/*.ts"],
    rules: { "no-restricted-properties": "off" },
  },
  {
    files: ["src/middleware/error-handler.ts"],
    rules: { "max-params": ["error", 4] },
  },
  {
    files: ["src/config/logger.ts", "prisma/*.ts"],
    rules: { "no-console": "off" },
  },
);
