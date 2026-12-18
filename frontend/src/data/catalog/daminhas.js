// Catálogo "daminhas" — prefixo DM. `sizes` = idade em anos.
const daminhas = [
  { id: "dm1", code: "DM0001", name: "Florzinha", model: "princesa", color: "branco", sizes: ["2", "4", "6"] },
  { id: "dm2", code: "DM0002", name: "Bailarina", model: "tule", color: "rosa", sizes: ["1", "2", "4"] },
  { id: "dm3", code: "DM0003", name: "Jardim", model: "floral", color: "off-white", sizes: ["4", "6", "8"] },
  { id: "dm4", code: "DM0004", name: "Pérola", model: "princesa", color: "champanhe", sizes: ["6", "8", "10"] },
  { id: "dm5", code: "DM0005", name: "Lavanda", model: "tule", color: "lilas", sizes: ["2", "4"] },
  { id: "dm6", code: "DM0006", name: "Anjinha", model: "floral", color: "branco", sizes: ["8", "10", "12"] },
].map((product) => ({ ...product, category: "daminhas" }));

export default daminhas;
