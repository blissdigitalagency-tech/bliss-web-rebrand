import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // AI Readiness Check engine and tests: plain Node (CommonJS), tested by
    // its own suite (npm run test:ai-readiness)
    "ai-readiness/**",
    // Tracking Checker engine and tests: the same (npm run test:tracking-checker)
    "tracking-checker/**",
  ]),
]);

export default eslintConfig;
