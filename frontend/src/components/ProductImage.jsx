import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { getCategory } from "../data/categories";
import { MonogramLetters } from "./Monogram";

// Foto em moldura de ARCO (assinatura visual). Sem foto, mostra uma
// moldura "foto em breve" no tom da categoria — assim o site já pode ir
// ao ar antes do ensaio fotográfico.
const ProductImage = ({ product, className = "", compact = false }) => {
  const category = getCategory(product.category);

  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-arch bg-blush/40 ${className}`}>
      {product.image ? (
        <LazyLoadImage
          effect="blur"
          src={product.image}
          alt={`${product.name}${category ? ` — ${category.shortLabel}` : ""}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          wrapperClassName="block h-full w-full"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-pearl via-blush/50 to-blush text-champagne-dark"
          role="img"
          aria-label={`${product.name} — foto em breve`}
        >
          <span className={`h-1 w-10 rounded-full ${category?.tint ?? "bg-champagne"}`} />
          <MonogramLetters className={`${compact ? "w-6" : "w-12"} text-champagne-dark/70`} />
          {!compact && (
            <>
              <span className="font-display text-2xl italic text-midnight/80">{product.name}</span>
              <span className="text-[0.65rem] uppercase tracking-[0.3em]">foto em breve</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductImage;
