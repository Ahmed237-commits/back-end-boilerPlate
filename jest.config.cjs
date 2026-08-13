module.exports = {
  testEnvironment: "node",

  clearMocks: true,

  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],

  testMatch: ["<rootDir>/tests/**/*.test.js"],
};