module.exports = {
  testEnvironment: "node",

  clearMocks: true,

  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],

  testMatch: [
    "<rootDir>/tests/**/*.test.js",
  ],

  coverageDirectory: "coverage",

  collectCoverageFrom: [
    "**/*.js",
    "!node_modules/**",
    "!coverage/**",
    "!server.js",
    "!scripts/**",
  ],
};