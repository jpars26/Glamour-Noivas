import ProductCard from "./ProductCard";
import { useReveal } from "../hooks/useReveal";

const ProductGrid = ({ products, noun = ["peça", "peças"], hasActiveFilter = false, onClearFilters }) => {
  const gridRef = useReveal({ stagger: 0.08, y: 36 });

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <p className="font-display text-2xl italic text-midnight/70">
          {hasActiveFilter ? `Nenhum ${noun[0]} com esse filtro.` : `Em breve, novos ${noun[1]} por aqui.`}
        </p>
        {hasActiveFilter && (
          <button type="button" onClick={onClearFilters} className="btn-outline mt-6">
            Limpar filtros
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <p className="eyebrow pb-6 text-center" aria-live="polite">
        {products.length} {products.length === 1 ? noun[0] : noun[1]}
      </p>
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        data-testid="product-grid"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
