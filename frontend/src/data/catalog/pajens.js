// Catálogo "pajens" — prefixo PJ. `sizes` = idade em anos.
const pajens = [
  { id: "pj1", code: "PJ0001", name: "Mini Noivo", model: "social-completo", color: "preto", sizes: ["2", "4", "6", "8"] },
  { id: "pj2", code: "PJ0002", name: "Cavalheiro", model: "colete", color: "cinza-claro", sizes: ["4", "6", "8"] },
  { id: "pj3", code: "PJ0003", name: "Jardineiro", model: "suspensorio", color: "bege", sizes: ["1", "2", "4"] },
  { id: "pj4", code: "PJ0004", name: "Marinheiro", model: "suspensorio", color: "azul-marinho", sizes: ["2", "4", "6"] },
  { id: "pj5", code: "PJ0005", name: "Pequeno Lorde", model: "social-completo", color: "azul-marinho", sizes: ["6", "8", "10", "12"] },
].map((product) => ({ ...product, category: "pajens" }));

export default pajens;
