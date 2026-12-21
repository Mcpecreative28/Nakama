import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "no-eval": "error", "no-implied-eval": "error", "no-new-func": "error", "no-prototype-builtins": "error" } },
  globalIgnores([".next/**", "node_modules/**", "src/db/migrations/**", "coverage/**"])
]);
