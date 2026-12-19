import { Link } from "react-router-dom";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import { SparkleDivider } from "../components/Sparkle";
import Monogram from "../components/Monogram";
import store from "../config/store";
import { useReveal } from "../hooks/useReveal";

// TODO: substituir pela história real da loja.
const VALUES = [
  { title: "Família inteira", text: "Da noiva ao pajem mais novo: vestimos todo o evento, com tudo combinando." },
  { title: "Ajuste no ponto", text: "Costureira própria para deixar cada peça perfeita — em adultos e crianças." },
  { title: "Atendimento com hora marcada", text: "Prova tranquila, só sua, com consultora dedicada." },
];

const AboutPage = () => {
  const ref = useReveal({ stagger: 0.12 });
  const years = new Date().getFullYear() - store.since;

  return (
    <Layout>
      <Seo path="/sobre" />

      <section className="bg-midnight px-4 py-24 text-center text-pearl sm:px-6">
        <Monogram ring size={112} className="mx-auto text-pearl" />
        <p className="eyebrow mt-4 text-champagne">Desde {store.since}</p>
        <h1 className="mt-4 font-display text-5xl font-medium sm:text-6xl">
          {years > 0 ? `${years} anos` : "Anos"} vestindo
          <br />
          <span className="italic text-champagne">momentos</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-light text-pearl/75">
          A {store.name} nasceu para que cada pessoa do evento — da noiva à debutante, da madrinha à
          daminha — se sinta protagonista do próprio momento.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="section-title text-center">O que nos move</h2>
        <SparkleDivider className="mt-5" />
        <ul ref={ref} className="mt-12 grid gap-6 sm:grid-cols-3">
          {VALUES.map((value) => (
            <li key={value.title} className="rounded-3xl border border-line bg-surface p-8 text-center">
              <h3 className="font-display text-2xl text-midnight">{value.title}</h3>
              <p className="mt-3 text-sm font-light text-midnight/70">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 pb-24 text-center sm:px-6">
        <h2 className="section-title">Vamos começar?</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/contato" className="btn-primary">Agendar prova</Link>
          <Link to="/colecoes" className="btn-outline">Ver coleções</Link>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
