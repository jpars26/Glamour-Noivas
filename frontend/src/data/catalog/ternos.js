// Catálogo "ternos" (noivo, padrinhos, pais, formandos) — prefixo T.
const ternos = [
  { id: "t1", code: "T0001", name: "Clássico", model: "tradicional", color: "preto", sizes: ["46", "48", "50", "52", "54"] },
  { id: "t2", code: "T0002", name: "Oxford", model: "slim", color: "azul-marinho", sizes: ["44", "46", "48", "50"] },
  { id: "t3", code: "T0003", name: "Black Tie", model: "smoking", color: "preto", sizes: ["46", "48", "50", "52"] },
  { id: "t4", code: "T0004", name: "Grafite", model: "slim", color: "grafite", sizes: ["44", "46", "48", "50", "52"] },
  { id: "t5", code: "T0005", name: "Riviera", model: "com-colete", color: "bege", sizes: ["46", "48", "50"] },
  { id: "t6", code: "T0006", name: "Padrinho", model: "com-colete", color: "cinza-claro", sizes: ["48", "50", "52", "54", "56"] },
].map((product) => ({ ...product, category: "ternos" }));

export default ternos;
