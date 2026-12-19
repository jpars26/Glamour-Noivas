import { getPageMeta, INDEXABLE_PATHS } from "../seo/meta";
import { getPageSchema, businessSchema, buildLlmsTxt } from "../seo/schema";
import categories from "../data/categories";

test("toda página indexável tem título e descrição próprios, com a cidade", () => {
  const titles = new Set();
  INDEXABLE_PATHS.forEach((path) => {
    const { title, description, noindex } = getPageMeta(path);
    expect(noindex).toBeFalsy();
    expect(description.length).toBeLessThanOrEqual(160);
    expect(`${title} ${description}`).toMatch(/Pouso Alegre/);
    titles.add(title);
  });
  expect(titles.size).toBe(INDEXABLE_PATHS.length);
});

test("minha seleção não é indexada e fica fora do sitemap", () => {
  expect(getPageMeta("/minha-selecao").noindex).toBe(true);
  expect(INDEXABLE_PATHS).not.toContain("/minha-selecao");
});

test("cada coleção tem texto de SEO e FAQ no schema", () => {
  categories.forEach((category) => {
    expect(category.seoText.length).toBeGreaterThan(150);
    const types = getPageSchema(`/colecoes/${category.slug}`).map((schema) => schema["@type"]);
    expect(types).toEqual(["BreadcrumbList", "FAQPage"]);
  });
});

test("schema da loja tem endereço, horários e WhatsApp", () => {
  const schema = businessSchema();
  expect(schema["@type"]).toBe("ClothingStore");
  expect(schema.address.addressLocality).toBe("Pouso Alegre");
  expect(schema.openingHoursSpecification).toHaveLength(2);
  expect(schema.contactPoint.map((point) => point.telephone)).toEqual(["+5535998849727", "+5535999373905"]);
  expect(schema.hasOfferCatalog.itemListElement).toHaveLength(categories.length);
});

test("llms.txt lista as coleções e o contato", () => {
  const text = buildLlmsTxt();
  expect(text.startsWith("# Glamour Noivas")).toBe(true);
  categories.forEach((category) => expect(text).toContain(`[${category.title}]`));
  expect(text).toContain("Av. Doutor Lisboa, 119");
});
