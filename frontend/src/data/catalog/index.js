import noivas from "./noivas";
import ternos from "./ternos";
import debutantes from "./debutantes";
import festa from "./festa";
import daminhas from "./daminhas";
import pajens from "./pajens";

// Lista plana de todos os produtos; cada um tem `category`.
const catalog = [...noivas, ...ternos, ...debutantes, ...festa, ...daminhas, ...pajens];

export const productsByCategory = (slug) => catalog.filter((product) => product.category === slug);

export const findProduct = (id) => catalog.find((product) => product.id === id);

export default catalog;
