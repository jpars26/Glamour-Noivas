import { Link, Navigate, useParams } from "react-router-dom";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import FilterBar from "../components/FilterBar";
import ProductGrid from "../components/ProductGrid";
import Faq from "../components/Faq";
import { SparkleDivider } from "../components/Sparkle";
import categories, { getCategory } from "../data/categories";
import { productsByCategory } from "../data/catalog";
import { useCatalogFilters } from "../hooks/useCatalogFilters";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const KIDS = ["daminhas", "pajens"];

const CategoryPage = () => {
  const { categoria } = useParams();
  const category = getCategory(categoria);
  const products = category ? productsByCategory(category.slug) : [];
  const filters = useCatalogFilters(products);

  if (!category) return <Navigate to="/colecoes" replace />;

  const isKids = KIDS.includes(category.slug);

  return (
    <Layout>
      <Seo path={`/colecoes/${category.slug}`} />

      <section className="relative overflow-hidden bg-gradient-to-b from-blush/50 to-pearl px-4 pb-6 pt-14 text-center sm:px-6">
        <span className={`mx-auto block h-1 w-16 rounded-full ${category.tint}`} />
        <p className="eyebrow mt-5">{category.moment}</p>
        <h1 className="mt-2 font-display text-5xl font-medium text-midnight sm:text-6xl">{category.title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-base font-light text-midnight/75">{category.description}</p>
        <SparkleDivider className="mt-6" />

        <nav className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Outras coleções">
          {categories.map((item) => (
            <Link
              key={item.slug}
              to={`/colecoes/${item.slug}`}
              aria-current={item.slug === category.slug ? "page" : undefined}
              className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs transition-colors ${
                item.slug === category.slug
                  ? "border-midnight bg-midnight text-pearl"
                  : "border-line bg-surface text-midnight/70 hover:border-champagne"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${item.tint}`} />
              {item.title}
            </Link>
          ))}
        </nav>
      </section>

      <FilterBar
        options={filters.options}
        selected={filters.selected}
        onToggle={filters.toggle}
        onClear={filters.clear}
        codeValue={filters.code}
        onCodeChange={filters.setCode}
        sizeLabel={isKids ? "Idade" : "Tamanho"}
        sizeSuffix={isKids ? " anos" : ""}
      />

      <ProductGrid
        products={filters.filtered}
        noun={category.itemNoun}
        hasActiveFilter={filters.hasActiveFilter}
        onClearFilters={filters.clear}
      />

      {/* Texto sobre a coleção: ajuda o Google e as IAs a entender a página */}
      <section className="mx-auto max-w-3xl px-4 pt-16 text-center sm:px-6">
        <h2 className="section-title">{category.seoHeading}</h2>
        <SparkleDivider className="mt-5" />
        <p className="mt-6 text-base font-light leading-relaxed text-midnight/75">{category.seoText}</p>
      </section>

      <Faq items={category.faq} />

      <section className="px-4 pb-20 text-center sm:px-6">
        <a href={buildWhatsAppUrl(category.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Falar com uma consultora
        </a>
      </section>
    </Layout>
  );
};

export default CategoryPage;
