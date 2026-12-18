import { Link } from "react-router-dom";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import MomentPicker from "../components/MomentPicker";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import ProductCard from "../components/ProductCard";
import { Sparkle } from "../components/Sparkle";
import catalog from "../data/catalog";
import { useReveal } from "../hooks/useReveal";

// Destaques: a 1ª peça de cada categoria (trocar por uma curadoria real).
const highlights = ["noivas", "debutantes", "daminhas"].map((slug) =>
  catalog.find((product) => product.category === slug)
);

const HomePage = () => {
  const cortejoRef = useReveal();
  const highlightsRef = useReveal({ stagger: 0.1 });

  return (
    <Layout>
      <Seo
        description="Vestidos de noiva, debutantes, festa, daminhas e pajens. Vista todos os momentos do seu evento num só lugar."
        path="/"
      />
      <Hero />
      <MomentPicker />

      {/* Chamada para o diferencial: o cortejo inteiro em um lugar */}
      <section ref={cortejoRef} className="px-4 py-6 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-daminhas/40 via-blush to-pajens/25 px-6 py-14 text-center sm:px-16">
          <Sparkle size={22} twinkle className="absolute left-8 top-8 text-champagne" />
          <Sparkle size={14} twinkle className="absolute bottom-10 right-12 text-champagne" style={{ animationDelay: "0.8s" }} />
          <p className="eyebrow">Exclusivo Glamour</p>
          <h2 className="section-title mt-3">Monte o cortejo do seu casamento</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light text-midnight/75 sm:text-base">
            Escolha o look de cada daminha e pajem, informe as idades e mande tudo de uma vez pelo
            WhatsApp. A gente separa os tamanhos e agenda a prova das crianças.
          </p>
          <Link to="/cortejo" className="btn-primary mt-8">
            Montar meu cortejo
          </Link>
        </div>
      </section>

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
