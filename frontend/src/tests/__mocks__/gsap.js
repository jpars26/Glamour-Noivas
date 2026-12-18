const gsap = {
  registerPlugin: jest.fn(),
  context: jest.fn((callback) => {
    callback();
    return { revert: jest.fn() };
  }),
  matchMedia: jest.fn(() => ({
    add: jest.fn((_query, callback) => typeof callback === "function" && callback({})),
    revert: jest.fn(),
  })),
  fromTo: jest.fn(),
  to: jest.fn(),
  set: jest.fn(),
  utils: { toArray: jest.fn((value) => Array.from(value ?? [])) },
};

module.exports = gsap;
module.exports.default = gsap;
