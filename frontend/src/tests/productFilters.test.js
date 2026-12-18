import {
  computeAvailableFilterOptions,
  filterProducts,
  matchesCode,
  normalizeCodeQuery,
  parseFilterParam,
  displayLabel,
} from "../utils/productFilters";

const products = [
  { id: "a", code: "DM0001", color: "branco", model: "princesa", sizes: ["2", "4", "10"] },
  { id: "b", code: "DM0002", color: "rosa", model: "tule", sizes: ["1", "2"] },
  { id: "c", code: "PJ0003", color: "preto", model: "social-completo", sizes: ["PP", "M"] },
  { id: "d", name: "sem dados" },
];

describe("computeAvailableFilterOptions", () => {
  test("lista cores, modelos e tamanhos únicos", () => {
    const options = computeAvailableFilterOptions(products);
    expect(options.colors).toEqual(["branco", "preto", "rosa"]);
    expect(options.models).toEqual(["princesa", "social-completo", "tule"]);
  });

  test("ordena idades numericamente e letras na ordem PP..GG", () => {
    expect(computeAvailableFilterOptions(products).sizes).toEqual(["1", "2", "4", "10", "PP", "M"]);
  });
});

describe("filterProducts", () => {
  test("sem filtros devolve tudo", () => {
    expect(filterProducts(products)).toHaveLength(4);
  });

  test("filtra por idade (qualquer tamanho disponível)", () => {
    expect(filterProducts(products, { sizes: ["2"] }).map((p) => p.id)).toEqual(["a", "b"]);
    expect(filterProducts(products, { sizes: ["10"] }).map((p) => p.id)).toEqual(["a"]);
  });

  test("combina dimensões com E e valores da mesma dimensão com OU", () => {
    const result = filterProducts(products, { colors: ["branco", "rosa"], sizes: ["1"] });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  test("filtra por código", () => {
    expect(filterProducts(products, { code: "pj3" }).map((p) => p.id)).toEqual(["c"]);
  });
});

describe("busca por código", () => {
  test("normaliza o texto digitado", () => {
    expect(normalizeCodeQuery(" cód. dm-0003 ")).toBe("DM0003");
  });

  test("aceita só o número, com ou sem prefixo", () => {
    expect(matchesCode("DM0003", "3")).toBe(true);
    expect(matchesCode("DM0003", "dm3")).toBe(true);
    expect(matchesCode("DM0003", "pj3")).toBe(false);
  });
});

test("parseFilterParam e displayLabel", () => {
  expect(parseFilterParam("a,,b")).toEqual(["a", "b"]);
  expect(parseFilterParam(null)).toEqual([]);
  expect(displayLabel("social-completo")).toBe("Social Completo");
});
