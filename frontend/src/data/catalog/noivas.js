// Catálogo "noivas" — prefixo de código N.
// Produtos de exemplo: trocar nomes/fotos pelos reais. Sem `image`, o card
// mostra a moldura "foto em breve" no tom da categoria.
// Para adicionar foto: import foto from "../../assets/images/noivas/n0001.webp"
// e usar `image: foto`.
const noivas = [
  { id: "n1", code: "N0001", name: "Aurora", model: "princesa", color: "branco", sizes: ["P", "M", "G"] },
  { id: "n2", code: "N0002", name: "Celeste", model: "sereia", color: "off-white", sizes: ["PP", "P", "M"] },
  { id: "n3", code: "N0003", name: "Íris", model: "evase", color: "marfim", sizes: ["M", "G", "GG"] },
  { id: "n4", code: "N0004", name: "Luna", model: "minimalista", color: "off-white", sizes: ["P", "M"] },
  { id: "n5", code: "N0005", name: "Valentina", model: "princesa", color: "champanhe", sizes: ["M", "G"] },
  { id: "n6", code: "N0006", name: "Serena", model: "sereia", color: "branco", sizes: ["P", "M", "G"] },
].map((product) => ({ ...product, category: "noivas" }));

export default noivas;
