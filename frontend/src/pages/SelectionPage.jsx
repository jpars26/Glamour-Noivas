import { Link } from "react-router-dom";
import { FaWhatsapp, FaTimes } from "react-icons/fa";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import ProductImage from "../components/ProductImage";
import { SparkleDivider } from "../components/Sparkle";
import { useSelection } from "../context/SelectionContext";
import categories from "../data/categories";
import { buildWhatsAppUrl, getSelectionMessage } from "../utils/whatsapp";

// "Minha Seleção" — os favoritos agrupados por momento, prontos para virar
// um pedido de prova no WhatsApp.
const SelectionPage = () => {
  const { items, remove, clear } = useSelection();
  const groups = categories
    .map((category) => ({ category, items: items.filter((item) => item.category === category.slug) }))
    .filter((group) => group.items.length > 0);

  return (
    <Layout>
      <Seo title="Minha seleção" path="/minha-selecao" />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <p className="eyebrow">Seus favoritos</p>
          <h1 className="section-title mt-3">Minha seleção</h1>
          <SparkleDivider className="mt-5" />
        </div>

        {items.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="font-display text-2xl italic text-midnight/70">Sua seleção ainda está vazia.</p>
            <p className="mt-2 text-sm font-light text-midnight/60">Toque no coração das peças que você amar.</p>
            <Link to="/colecoes" className="btn-primary mt-8">Explorar coleções</Link>
          </div>
        ) : (
          <>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={buildWhatsAppUrl(getSelectionMessage(items))} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <FaWhatsapp /> Agendar prova com estas peças
              </a>
              <button type="button" onClick={clear} className="btn-outline">Limpar seleção</button>
            </div>

            {groups.map(({ category, items: groupItems }) => (
              <div key={category.slug} className="mt-14">
                <h2 className="flex items-center gap-3 font-display text-2xl text-midnight">
                  <span className={`h-2 w-2 rounded-full ${category.tint}`} />
                  {category.title}
                  <span className="text-sm text-midnight/50">({groupItems.length})</span>
                </h2>
                <ul className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                  {groupItems.map((item) => (
                    <li key={item.id} className="relative">
                      <ProductImage product={item} />
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label={`Remover ${item.name}`}
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-pearl/95 text-midnight shadow hover:text-red-700"
                      >
                        <FaTimes size={12} />
                      </button>
                      <p className="mt-3 text-center font-display text-xl">{item.name}</p>
                      <p className="text-center text-xs text-midnight/50">Cód. {item.code}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}
      </section>
    </Layout>
  );
};

export default SelectionPage;
