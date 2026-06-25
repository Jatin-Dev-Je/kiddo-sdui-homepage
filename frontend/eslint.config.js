const expo = require("eslint-config-expo/flat");
const prettier = require("eslint-config-prettier");

// ESLint v9 flat config. Expo's preset for RN/Expo rules, Prettier turning off
// stylistic rules that would fight the formatter.
module.exports = [
  ...expo,
  prettier,
  {
    ignores: ["node_modules/**", ".expo/**", "dist/**", "tests/__mocks__/**"],
  },
];
