import { FaQuoteLeft } from "react-icons/fa";
import testimonials from "../data/testimonials";
import { getCategory } from "../data/categories";
import { useReveal } from "../hooks/useReveal";

// Carrossel com CSS scroll-snap (sem react-slick — menos JS e funciona
// bem com o dedo no celular).
const Testimonials = () => {
  const ref = useReveal();
  return (
    <section ref={ref} className="px-4 py-20 sm:px-6" data-testid="testimonials">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-center">Depoimentos</p>
        <h2 className="section-title mt-3 text-center">Quem já brilhou com a gente</h2>
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {testimonials.map((item) => {
            const category = getCategory(item.category);
            return (
              <li key={item.name} className="w-72 shrink-0 snap-center rounded-3xl border border-line bg-surface p-7 sm:w-auto">
                <FaQuoteLeft className="text-champagne" />
                <p className="mt-4 font-display text-lg italic leading-snug text-midnight/85">{item.text}</p>
                <div className="mt-5 flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${category?.tint ?? "bg-champagne"}`} />
                  <span className="text-xs uppercase tracking-[0.2em] text-midnight/60">{item.name}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
