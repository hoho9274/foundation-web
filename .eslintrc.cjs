module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "next/core-web-vitals"
  ],
  env: {
    node: true,
    browser: true,
    es2022: true
  },
  ignorePatterns: ["dist", "node_modules", ".next", "public/sw.js"],
  rules: {
    "@typescript-eslint/no-explicit-any": "warn"
  }
};
