import { useReveal } from "../hooks/useReveal";

const STEPS = [
  { n: "01", title: "Escolha", text: "Navegue pelas coleções e salve seus favoritos em Minha Seleção." },
  { n: "02", title: "Agende", text: "Mande sua seleção pelo WhatsApp e marque a prova na loja." },
  { n: "03", title: "Prove e ajuste", text: "Nossa costureira deixa cada peça perfeita — inclusive nas crianças." },
  { n: "04", title: "Brilhe", text: "Retire tudo pronto, passado e embalado para o grande dia." },
];

const HowItWorks = () => {
  const ref = useReveal({ stagger: 0.12 });
  return (
    <section className="bg-midnight px-4 py-20 text-pearl sm:px-6" data-testid="how-it-works">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-center text-champagne">Como funciona</p>
        <h2 className="mt-3 text-center font-display text-3xl font-medium sm:text-4xl">Do primeiro clique ao grande dia</h2>
        <ol ref={ref} className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.n} className="border-t border-pearl/15 pt-6">
              <span className="font-display text-4xl italic text-champagne">{step.n}</span>
              <h3 className="mt-2 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm font-light text-pearl/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
