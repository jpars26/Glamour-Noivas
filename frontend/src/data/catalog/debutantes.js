// Catálogo "debutantes" — prefixo de código DB.
// `twoInOne: true` marca vestidos com saia removível (selo "2 em 1" no card).
const debutantes = [
  { id: "db1", code: "DB0001", name: "Estrela", model: "princesa", color: "rosa", sizes: ["PP", "P", "M"], twoInOne: true },
  { id: "db2", code: "DB0002", name: "Constelação", model: "princesa", color: "azul-claro", sizes: ["P", "M"] },
  { id: "db3", code: "DB0003", name: "Brilho", model: "sereia", color: "dourado", sizes: ["P", "M", "G"] },
  { id: "db4", code: "DB0004", name: "Primavera", model: "princesa", color: "lilas", sizes: ["PP", "P"], twoInOne: true },
  { id: "db5", code: "DB0005", name: "Noite de Gala", model: "sereia", color: "vermelho", sizes: ["P", "M"] },
  { id: "db6", code: "DB0006", name: "Valsa", model: "curto", color: "prata", sizes: ["PP", "P", "M"] },
].map((product) => ({ ...product, category: "debutantes" }));

export default debutantes;
