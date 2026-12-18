// Título, descrição e indexação de cada página — num lugar só.
// Usado pelo <Seo> (navegação no navegador) e pelo scripts/prerender.js
// (HTML estático que o Google e as IAs leem).
import store from "../config/store";
import categories, { getCategory } from "../data/categories";

const CITY = `${store.address.city} (${store.address.state})`;
const SUFFIX = ` | ${store.name}`;

export const OG_IMAGE = "/og-image.jpg";

const PAGES = {
  "/": {
    title: `${store.name} | Vestidos de Noiva, Debutante e Ternos em ${store.address.city}`,
    description: `Loja de noivas em ${CITY} desde ${store.since}: vestidos de noiva, ternos para noivo e padrinhos, debutantes, madrinhas, daminhas e pajens. Agende sua prova.`,
  },
  "/colecoes": {
    title: `Coleções: Noivas, Ternos, Debutantes, Festa, Daminhas e Pajens${SUFFIX}`,
    description: `Todas as coleções da ${store.name} em ${CITY}: vestidos de noiva, ternos, vestidos de debutante, festa e madrinhas, daminhas e pajens.`,
  },
  "/sobre": {
    title: `Nossa História: Loja de Noivas em ${store.address.city} desde ${store.since}${SUFFIX}`,
    description: `Desde ${store.since}, a ${store.name} veste noivas, noivos, debutantes, madrinhas, daminhas e pajens em ${CITY} e no ${store.region}.`,
  },
  "/contato": {
    title: `Agende sua Prova em ${CITY}${SUFFIX}`,
    description: `Agende sua prova na ${store.name}: ${store.address.street}, ${store.address.city} - ${store.address.state}. Tel. ${store.phoneDisplay}. Atendimento com hora marcada.`,
  },
  "/minha-selecao": {
    title: `Minha seleção${SUFFIX}`,
    description: `Peças que você separou na ${store.name}.`,
    noindex: true,
  },
};

export const getPageMeta = (path) => {
  if (PAGES[path]) return { path, ...PAGES[path] };
  const match = path.match(/^\/colecoes\/([^/]+)$/);
  const category = match && getCategory(match[1]);
  if (category) {
    return { path, title: `${category.seoTitle}${SUFFIX}`, description: category.seoDescription };
  }
  return { path, ...PAGES["/"] };
};

// Páginas que entram no sitemap e são pré-renderizadas.
export const INDEXABLE_PATHS = [
  "/",
  "/colecoes",
  ...categories.map((category) => `/colecoes/${category.slug}`),
  "/sobre",
  "/contato",
];

// Pré-renderizadas mas fora do sitemap (noindex).
export const PRERENDER_PATHS = [...INDEXABLE_PATHS, "/minha-selecao"];

export const absoluteUrl = (path = "/") => `${store.siteUrl}${path === "/" ? "" : path}`;
