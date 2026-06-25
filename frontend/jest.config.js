/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  testMatch: ["<rootDir>/tests/**/*.test.ts"],
  // The tests target pure logic — schemas, store mutations, the data boundary.
  // React Native components are not loaded, so no RN preset is needed and the
  // suite stays fast (~8s cold start).
  moduleNameMapper: {
    "^react-native$": "<rootDir>/tests/__mocks__/react-native.ts",
  },
  // Expo / RN sets __DEV__ at build time; Jest does not, so we wire it as a
  // global. App code uses it for dev-only `console.warn` paths that would
  // otherwise be undefined at test time.
  globals: { __DEV__: false },
  transform: {
    "^.+\\.tsx?$": ["ts-jest", {}],
  },
};
