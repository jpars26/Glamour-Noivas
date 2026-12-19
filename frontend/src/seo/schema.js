// Dados estruturados (schema.org / JSON-LD) e llms.txt.
// O Google usa para o painel da loja, horários, perguntas frequentes e trilha
// de navegação; as IAs usam para entender o que a loja é e onde fica.
import store, { formatBrPhone, whatsappNumbers } from "../config/store";
import categories, { getCategory } from "../data/categories";
import { GENERAL_FAQ } from "../data/faq";
import { absoluteUrl, getPageMeta, INDEXABLE_PATHS, OG_IMAGE } from "./meta";

const STORE_ID = `${store.siteUrl}/#loja`;
const e164 = (digits) => `+${digits}`;

export const businessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "@id": STORE_ID,
  name: store.name,
  slogan: store.slogan,
  url: absoluteUrl("/"),
  image: absoluteUrl(OG_IMAGE),
  logo: absoluteUrl("/icon-512.png"),
  description: getPageMeta("/").description,
  foundingDate: String(store.since),
  telephone: e164(store.phoneNumber),
  email: store.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: store.address.street,
    addressLocality: store.address.city,
    addressRegion: store.address.state,
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: store.address.city },
    { "@type": "AdministrativeArea", name: store.region },
  ],
  contactPoint: whatsappNumbers().map((number) => ({
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: e164(number),
    availableLanguage: "pt-BR",
  })),
  openingHoursSpecification: store.hours.map((hour) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: hour.schemaDays,
    opens: hour.opens,
    closes: hour.closes,
  })),
  sameAs: Object.values(store.social).filter(Boolean),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Coleções",
    itemListElement: categories.map((category) => ({
      "@type": "OfferCatalog",
      name: category.title,
      description: category.seoDescription,
      url: absoluteUrl(`/colecoes/${category.slug}`),
    })),
  },
});

const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: store.name,
  url: absoluteUrl("/"),
  inLanguage: "pt-BR",
  publisher: { "@id": STORE_ID },
});

const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: absoluteUrl(path),
  })),
});

const faqSchema = (faq) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

// Lista de blocos JSON-LD de cada página.
export const getPageSchema = (path) => {
  if (path === "/") return [businessSchema(), websiteSchema()];
  if (path === "/colecoes") return [breadcrumbSchema([["Início", "/"], ["Coleções", "/colecoes"]])];
  if (path === "/sobre") return [businessSchema(), breadcrumbSchema([["Início", "/"], ["Nossa história", "/sobre"]])];
  if (path === "/contato")
    return [businessSchema(), faqSchema(GENERAL_FAQ), breadcrumbSchema([["Início", "/"], ["Agendar prova", "/contato"]])];

  const match = path.match(/^\/colecoes\/([^/]+)$/);
  const category = match && getCategory(match[1]);
  if (category) {
    return [
      breadcrumbSchema([["Início", "/"], ["Coleções", "/colecoes"], [category.title, path]]),
      faqSchema(category.faq),
    ];
  }
  return [];
};

// llms.txt — resumo em texto simples para assistentes de IA (padrão llmstxt.org).
export const buildLlmsTxt = () => {
  const lines = [
    `# ${store.name}`,
    "",
    `> ${getPageMeta("/").description}`,
    "",
    `- Endereço: ${store.address.street}, ${store.address.city} - ${store.address.state}, Brasil`,
    `- Telefone: ${store.phoneDisplay}`,
    ...whatsappNumbers().map((number) => `- WhatsApp: ${formatBrPhone(number)} (https://wa.me/${number})`),
    `- E-mail: ${store.email}`,
    `- Horário: ${store.hours.map((hour) => `${hour.days}, ${hour.time}`).join("; ")}`,
    `- Fundada em: ${store.since}`,
    `- Atende: ${store.address.city} e região do ${store.region}`,
    ...Object.entries(store.social)
      .filter(([, url]) => url)
      .map(([name, url]) => `- ${name[0].toUpperCase()}${name.slice(1)}: ${url}`),
    "",
    "## Coleções",
    "",
    ...categories.map(
      (category) => `- [${category.title}](${absoluteUrl(`/colecoes/${category.slug}`)}): ${category.seoText}`
    ),
    "",
    "## Perguntas frequentes",
    "",
    ...[...GENERAL_FAQ, ...categories.flatMap((category) => category.faq)].map(({ q, a }) => `- **${q}** ${a}`),
    "",
    "## Páginas",
    "",
    ...INDEXABLE_PATHS.map((path) => `- [${getPageMeta(path).title}](${absoluteUrl(path)})`),
    "",
  ];
  return lines.join("\n");
};
