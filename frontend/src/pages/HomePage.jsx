import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import MomentPicker from "../components/MomentPicker";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import ProductCard from "../components/ProductCard";
import { MonogramDivider } from "../components/Monogram";
import store from "../config/store";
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
      <Seo path="/" />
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

      {/* Apresentação local: quem somos, onde estamos, o que vestimos */}
      <section className="mx-auto max-w-3xl px-4 pt-20 text-center sm:px-6">
        <p className="eyebrow">Desde {store.since}</p>
        <h2 className="section-title mt-3">Loja de noivas em {store.address.city}</h2>
        <MonogramDivider className="mt-5" />
        <p className="mt-6 text-base font-light leading-relaxed text-midnight/75">
          A {store.name} fica na {store.address.street}, em {store.address.city} ({store.address.state}),
          e atende noivas e famílias de todo o {store.region}. Aqui você encontra vestidos de noiva,
          ternos para o noivo e os padrinhos, vestidos de debutante para a festa de 15 anos, vestidos
          de festa e de madrinha, e roupas de daminha e pajem — tudo com prova, ajuste e atendimento
          com hora marcada.
        </p>
      </section>
      <Testimonials />
    </Layout>
  );
};

export default HomePage;
