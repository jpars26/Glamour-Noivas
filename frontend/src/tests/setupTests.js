import "@testing-library/jest-dom";

jest.mock("react-lazy-load-image-component", () => ({
  // eslint-disable-next-line jsx-a11y/alt-text
  LazyLoadImage: ({ effect, wrapperClassName, ...props }) => <img {...props} />,
}));

global.matchMedia =
  global.matchMedia ||
  function () {
    return { matches: false, addListener: jest.fn(), removeListener: jest.fn(), addEventListener: jest.fn(), removeEventListener: jest.fn() };
  };

window.scrollTo = jest.fn();

beforeEach(() => {
  localStorage.clear();
});
