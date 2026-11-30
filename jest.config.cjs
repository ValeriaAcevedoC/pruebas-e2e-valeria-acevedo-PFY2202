
module.exports = {
  testEnvironment: "jsdom",

  testEnvironmentOptions: {
    customExportConditions: ["node", "node-addons"],
  },

  transform: {
    "^.+\\.[cm]?[jt]sx?$": "babel-jest",
  },

  transformIgnorePatterns: [],

  setupFilesAfterEnv: ["<rootDir>/jest.setup.cjs"],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/__mocks__/styleMock.cjs",
  },

  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
  ],

  coverageDirectory: "coverage",

  coverageReporters: ["text", "html", "lcov"],

  coverageThreshold: {
    global: {
      statements: 50,
      functions: 50,
      lines: 50,
    },
  },
};
