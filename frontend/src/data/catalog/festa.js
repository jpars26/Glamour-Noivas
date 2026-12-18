// Catálogo "festa" (madrinhas, mães, formaturas, convidadas) — prefixo F.
const festa = [
  { id: "f1", code: "F0001", name: "Esmeralda", model: "sereia", color: "verde-esmeralda", sizes: ["P", "M", "G"] },
  { id: "f2", code: "F0002", name: "Safira", model: "evase", color: "azul-marinho", sizes: ["M", "G", "GG"] },
  { id: "f3", code: "F0003", name: "Rubi", model: "princesa", color: "vermelho", sizes: ["P", "M"] },
  { id: "f4", code: "F0004", name: "Ametista", model: "evase", color: "lilas", sizes: ["P", "M", "G"] },
  { id: "f5", code: "F0005", name: "Quartzo", model: "midi", color: "rosa", sizes: ["PP", "P", "M"] },
  { id: "f6", code: "F0006", name: "Ônix", model: "sereia", color: "preto", sizes: ["M", "G"] },
].map((product) => ({ ...product, category: "festa" }));

export default festa;
