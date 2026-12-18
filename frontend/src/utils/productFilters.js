// Mesma lógica de filtros da Iara (cor / modelo / código na URL), com uma
// dimensão a mais: TAMANHO — essencial para daminhas e pajens (escolhidos
// pela idade da criança) e para os ternos (numeração 44 a 56).

const SIZE_ORDER = ["1", "2", "4", "6", "8", "10", "12", "14", "16", "PP", "P", "M", "G", "GG",
  "44", "46", "48", "50", "52", "54", "56"];

const sortSizes = (sizes) =>
  sizes.sort((a, b) => {
    const ia = SIZE_ORDER.indexOf(a);
    const ib = SIZE_ORDER.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

export const computeAvailableFilterOptions = (products) => {
  const colors = new Set();
  const models = new Set();
  const sizes = new Set();

  products.forEach((product) => {
    if (product.color) colors.add(product.color);
    if (product.model) models.add(product.model);
    (product.sizes ?? []).forEach((size) => sizes.add(size));
  });

  return {
    colors: Array.from(colors).sort(),
    models: Array.from(models).sort(),
    sizes: sortSizes(Array.from(sizes)),
  };
};

// Aceita "D0003", "d3", "cód. D0003" ou só "3".
export const normalizeCodeQuery = (value) =>
  (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim()
    .replace(/^COD\.?/, "")
    .replace(/[^A-Z0-9]/g, "");

export const matchesCode = (productCode, query) => {
  const q = normalizeCodeQuery(query);
  if (!q) return true;
  if (!productCode) return false;
  const code = productCode.toUpperCase();
  const [, prefix = "", digits = ""] = code.match(/^([A-Z]*)(\d*)$/) ?? [];
  const [, qPrefix = "", qDigits = ""] = q.match(/^([A-Z]*)(\d*)$/) ?? [];
  if (qDigits && (!qPrefix || qPrefix === prefix)) {
    return Number(digits) === Number(qDigits);
  }
  return code.includes(q);
};

export const filterProducts = (
  products,
  { colors = [], models = [], sizes = [], code = "" } = {}
) =>
  products.filter((product) => {
    const okColor = colors.length === 0 || colors.includes(product.color);
    const okModel = models.length === 0 || models.includes(product.model);
    const okSize =
      sizes.length === 0 || (product.sizes ?? []).some((size) => sizes.includes(size));
    return okColor && okModel && okSize && matchesCode(product.code, code);
  });

export const parseFilterParam = (value) => (value ? value.split(",").filter(Boolean) : []);

export const displayLabel = (slug) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
