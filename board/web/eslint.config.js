import js from "@eslint/js";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const generatedClient = {
  regex: "(^|/)generated(/|$)|^openapi-fetch$",
  message: "Only src/api/ uses the generated client. Import a function of @/api/ instead.",
};
const otherIcons = {
  group: ["@phosphor-icons/*", "react-icons", "react-icons/*", "lucide-react"],
  message: "Use @fradelli/ui/lucide-icons.",
};
const farRelative = {
  group: ["../../*"],
  message: "Use @/ for a file outside the parent folder.",
};

// A later block replaces the whole rule, so each one repeats the patterns that still count.
const restrictImports = (...patterns) => ({
  "no-restricted-imports": ["error", { patterns: [otherIcons, farRelative, ...patterns] }],
});

export default defineConfig([
  globalIgnores(["dist/", "src/api/generated/", "test-results/", "playwright-report/"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [reactHooks.configs.flat.recommended, jsxA11y.flatConfigs.strict],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-explicit-any": "error",
      ...restrictImports(generatedClient),
    },
  },
  { files: ["src/api/**"], rules: restrictImports() },
  {
    files: ["src/features/**"],
    rules: restrictImports(generatedClient, {
      group: ["@/app/*", "@/features/*"],
      message: "A feature uses only @/api, @/components/shared, and its own folder. Compose features in src/app/.",
    }),
  },
  {
    files: ["src/components/shared/**"],
    rules: restrictImports(generatedClient, {
      group: ["@/app/*", "@/features/*", "@/api/*"],
      message: "A shared component knows no feature and calls no API.",
    }),
  },
]);
