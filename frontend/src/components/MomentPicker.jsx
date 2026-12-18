import { Link } from "react-router-dom";
import categories from "../data/categories";
import { useReveal } from "../hooks/useReveal";
import { SparkleDivider } from "./Sparkle";

// "Qual é o seu momento?" — porta de entrada por ocasião, não por produto.
const MomentPicker = ({ title = "Qual é o seu momento?", headingLevel = "h2" }) => {
  const listRef = useReveal({ stagger: 0.1 });
  const Heading = headingLevel;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6" data-testid="moment-picker">
      <p className="eyebrow">Coleções</p>
      <Heading className="section-title mt-3">{title}</Heading>
      <SparkleDivider className="mt-5" />

      <ul ref={listRef} className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link to={`/colecoes/${category.slug}`} className="group block focus-visible:outline-none">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[11rem] overflow-hidden rounded-arch border border-line bg-gradient-to-b from-surface to-blush/60 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-champagne">
                <span className={`absolute inset-x-0 bottom-0 h-1.5 ${category.tint}`} />
                <div className="flex h-full flex-col items-center justify-center px-3">
                  <span className="text-[0.6rem] uppercase tracking-[0.3em] text-midnight/50">{category.moment}</span>
                  <span className="mt-2 font-display text-2xl font-medium text-midnight">{category.title}</span>
                </div>
              </div>
              <p className="mx-auto mt-4 max-w-[11rem] text-sm font-light text-midnight/70">{category.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MomentPicker;
