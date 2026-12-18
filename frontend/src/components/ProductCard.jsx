import { useRef, useState } from "react";
import { FaHeart, FaRegHeart, FaWhatsapp, FaShareAlt } from "react-icons/fa";
import { useSelection } from "../context/SelectionContext";
import { buildWhatsAppUrl, getSingleItemMessage } from "../utils/whatsapp";
import { buildItemShareUrl, sharePage } from "../utils/share";
import { absoluteUrl } from "../seo/meta";
import { displayLabel } from "../utils/productFilters";
import ProductImage from "./ProductImage";
import { Sparkle } from "./Sparkle";

const ProductCard = ({ product }) => {
  const { isSelected, toggle } = useSelection();
  const [burst, setBurst] = useState(false);
  const [toast, setToast] = useState("");
  const lastTap = useRef(0);
  const selected = isSelected(product.id);

  const handleToggle = () => {
    if (!selected) {
      setBurst(true);
      setTimeout(() => setBurst(false), 900);
    }
    toggle(product);
  };

  // Link da peça: página da coleção já filtrada pelo código (?codigo=T0001).
  const itemUrl = buildItemShareUrl(product.code, absoluteUrl(`/colecoes/${product.category}`));

  // Toque duplo na foto (celular) adiciona à seleção, como na Iara.
  const handleTouch = () => {
    const now = Date.now();
    if (now - lastTap.current < 300 && !selected) handleToggle();
    lastTap.current = now;
  };

  const handleShare = async () => {
    const result = await sharePage(itemUrl);
    if (result === "copied") {
      setToast("Link copiado!");
      setTimeout(() => setToast(""), 1800);
    }
  };

  return (
    <article className="group relative" data-testid="product-card">
      <div className="relative" onTouchStart={handleTouch}>
        <ProductImage product={product} />

        {product.twoInOne && (
          <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-midnight/85 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-champagne">
            2 em 1
          </span>
        )}

        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={selected}
          aria-label={selected ? `Remover ${product.name} da seleção` : `Adicionar ${product.name} à seleção`}
          className={`absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full shadow-md transition-all duration-300 ${
            selected ? "bg-champagne text-pearl" : "bg-pearl/95 text-midnight hover:text-champagne-dark"
          }`}
        >
          {selected ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
        </button>

        {burst && (
          <span className="pointer-events-none absolute bottom-10 left-1/2 animate-pop-up text-champagne">
            <Sparkle size={36} />
          </span>
        )}
      </div>

      <div className="mt-4 text-center">
        <p className="text-[0.65rem] uppercase tracking-[0.25em] text-midnight/50">
          {product.model ? displayLabel(product.model) : ""}
          {product.code ? ` · Cód. ${product.code}` : ""}
        </p>
        <h3 className="mt-1 font-display text-2xl font-medium text-midnight">{product.name}</h3>
        {product.sizes?.length > 0 && (
          <p className="mt-1 text-xs text-midnight/60">
            {["daminhas", "pajens"].includes(product.category) ? "Idades: " : "Tamanhos: "}
            {product.sizes.join(" · ")}
            {["daminhas", "pajens"].includes(product.category) ? " anos" : ""}
          </p>
        )}

        <div className="mt-3 flex items-center justify-center gap-2">
          <a
            href={buildWhatsAppUrl(getSingleItemMessage(product, itemUrl))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[0.65rem] uppercase tracking-[0.18em] text-midnight transition-colors hover:border-[#25D366] hover:text-[#1a9e4b]"
          >
            <FaWhatsapp size={14} /> Quero provar
          </a>
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Compartilhar ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-midnight transition-colors hover:border-champagne hover:text-champagne-dark"
          >
            <FaShareAlt size={13} />
          </button>
        </div>
        {toast && (
          <p role="status" className="mt-2 text-xs text-champagne-dark">
            {toast}
          </p>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
