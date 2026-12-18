// Cor (slug usado no catálogo) -> hex da bolinha do filtro.
const COLOR_HEX = {
  branco: "#FFFFFF",
  "off-white": "#F4EFE6",
  marfim: "#F2EAD3",
  champanhe: "#E8D5A8",
  nude: "#D9B99B",
  bege: "#D9C9A8",
  dourado: "#D4AF37",
  prata: "#C0C0C0",
  preto: "#1A1A1A",
  vermelho: "#B3323C",
  rosa: "#E8A5B6",
  lilas: "#B497C8",
  "azul-claro": "#8FB8DE",
  "azul-marinho": "#1B2A4A",
  "cinza-claro": "#B0B0B0",
  grafite: "#45484F",
  "verde-esmeralda": "#2E8B57",
};

export const colorHex = (slug) => COLOR_HEX[slug] ?? "#CCCCCC";

export default COLOR_HEX;
