import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // All images in this app are base64 data URLs — next/image does not support them
      "@next/next/no-img-element": "off",
      // Unused vars as warnings only, not errors
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      // Allow unescaped quotes in JSX (we use proper HTML entities where needed)
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
