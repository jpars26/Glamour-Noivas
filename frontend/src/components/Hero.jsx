import { Link } from "react-router-dom";
import store from "../config/store";
import { useParallax } from "../hooks/useParallax";
import { Sparkle } from "./Sparkle";
import Monogram from "./Monogram";

// Hero tipográfico com colagem de arcos. Quando houver fotos reais, basta
// passar `images` (3 imagens) — enquanto isso, os arcos usam os tons das
// categorias. (A Iara abre com vídeo em tela cheia; aqui a assinatura é a
// colagem de arcos + brilhos.)
const ARCHES = [
  { label: "Noivas", gradient: "from-pearl to-noivas", className: "h-44 w-24 sm:h-80 sm:w-52 translate-y-8 sm:translate-y-10" },
  { label: "Debutantes", gradient: "from-blush to-debutantes", className: "h-52 w-28 sm:h-96 sm:w-60 z-10" },
  { label: "Daminhas", gradient: "from-pearl to-daminhas", className: "h-40 w-24 sm:h-72 sm:w-48 translate-y-12 sm:translate-y-16" },
];

const SPARKLES = [
  { top: "8%", left: "12%", size: 14, delay: "0s", desktopOnly: true }, // no celular cairia sobre o selo GN
  { top: "18%", left: "88%", size: 20, delay: "0.6s" },
  { top: "70%", left: "6%", size: 12, delay: "1.2s" },
  { top: "82%", left: "92%", size: 16, delay: "0.3s" },
  { top: "45%", left: "50%", size: 10, delay: "1.8s" },
];

const Hero = ({ images = [] }) => {
  const collageRef = useParallax({ distance: 50 });

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pearl via-pearl to-blush/40" data-testid="hero">
      {SPARKLES.map((sparkle, index) => (
        <Sparkle
          key={index}
          size={sparkle.size}
          twinkle
          className={`absolute text-champagne/70 ${sparkle.desktopOnly ? "hidden md:block" : ""}`}
          style={{ top: sparkle.top, left: sparkle.left, animationDelay: sparkle.delay }}
        />
      ))}

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-3 md:justify-start">
            <Monogram ring size={46} ringClassName="text-champagne-dark" className="text-brand" />
            <p className="eyebrow">{store.name} · desde {store.since}</p>
          </div>
          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] text-midnight sm:text-6xl">
            Do altar
            <br />
            <span className="italic text-champagne-dark">à valsa dos 15</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base font-light text-midnight/75 md:mx-0">
            Noivas, noivos, debutantes, madrinhas, daminhas e pajens. Vista todos os momentos do seu evento
            num só lugar — com prova, ajuste e aquele brilho que só a gente entrega.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <Link to="/colecoes" className="btn-primary">
              Ver coleções
            </Link>
            <Link to="/contato" className="btn-outline">
              Agendar prova
            </Link>
          </div>
        </div>

        <div ref={collageRef} className="flex items-end justify-center gap-3 sm:gap-4" aria-hidden={images.length === 0}>
          {ARCHES.map((arch, index) => (
            <div
              key={arch.label}
              className={`relative shrink-0 overflow-hidden rounded-arch border-4 border-surface bg-gradient-to-b shadow-xl ${arch.gradient} ${arch.className}`}
            >
              {images[index] ? (
                <img src={images[index]} alt={arch.label} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-end pb-6 text-midnight/70">
                  <Sparkle size={18} className="mb-2 text-surface" />
                  <span className="font-display text-sm italic sm:text-lg">{arch.label}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
