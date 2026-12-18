import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import MomentPicker from "../components/MomentPicker";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import ProductCard from "../components/ProductCard";
import catalog from "../data/catalog";
import { useReveal } from "../hooks/useReveal";

// Destaques: a 1ª peça de cada categoria (trocar por uma curadoria real).
const highlights = ["noivas", "ternos", "debutantes"].map((slug) =>
  catalog.find((product) => product.category === slug)
);

const HomePage = () => {
  const highlightsRef = useReveal({ stagger: 0.1 });

  return (
    <Layout>
      <Seo
        description="Vestidos de noiva, ternos, debutantes, festa, daminhas e pajens. Vista todos os momentos do seu evento num só lugar."
        path="/"
      />
      <Hero />
      <MomentPicker />


      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="eyebrow text-center">Destaques</p>
        <h2 className="section-title mt-3 text-center">Peças que estão brilhando</h2>
        <div ref={highlightsRef} className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-3">
          {highlights.filter(Boolean).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <HowItWorks />
      <Testimonials />
    </Layout>
  );
};

export default HomePage;
