import { defineConfig } from "eslint/config";

import { createBaseConfig } from "../eslint.base.js";

export default defineConfig(
  ...createBaseConfig({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ["src/**/*.ts", "tests/**/*.ts"],
    rules: {
      "check-file/filename-naming-convention": ["error", { "**/*.ts": "KEBAB_CASE" }, { ignoreMiddleExtensions: true }],
    },
  },
);
