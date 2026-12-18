module.exports = {
  roots: ["<rootDir>/src/tests"],
  moduleNameMapper: {
    "^gsap$": "<rootDir>/src/tests/__mocks__/gsap.js",
    "^gsap/ScrollTrigger$": "<rootDir>/src/tests/__mocks__/ScrollTrigger.js",
    "^.+/config/firebase$": "<rootDir>/src/tests/__mocks__/firebase.js",
    "^.+\\.(jpg|jpeg|png|gif|webp|svg|mp4|mov|webm)$": "<rootDir>/src/tests/__mocks__/fileMock.js",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  setupFiles: ["<rootDir>/src/tests/polyfills.js"],
  setupFilesAfterEnv: ["<rootDir>/src/tests/setupTests.js"],
  testEnvironment: "jsdom",
  globals: { __MEMORY_ROUTER__: false },
};
