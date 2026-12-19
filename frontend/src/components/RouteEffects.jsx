import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Posição de rolagem de cada entrada do histórico (para o botão "voltar").
const savedScroll = new Map();

// `behavior: "instant"` ignora o scroll-behavior: smooth do CSS: a página nova
// já abre no topo, sem animação de rolagem.
const scrollToY = (top) => window.scrollTo({ top, left: 0, behavior: "instant" });

// Ao trocar de página:
//  - link/navegação nova → abre no topo;
//  - botão voltar/avançar do navegador → volta para onde a pessoa estava;
//  - fade-in suave do conteúdo.
const RouteEffects = ({ children }) => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const ref = useRef(null);

  // O navegador não deve tentar restaurar sozinho (numa SPA ele erra).
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  // Guarda a posição da página atual enquanto a pessoa rola.
  useEffect(() => {
    const key = location.key;
    const onScroll = () => savedScroll.set(key, window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.key]);

  const lastPathname = useRef(location.pathname);

  useLayoutEffect(() => {
    // Trocar filtros (?cor=…) só substitui a URL: continua onde está.
    const samePage = lastPathname.current === location.pathname;
    lastPathname.current = location.pathname;
    if (navigationType === "REPLACE" && samePage) return undefined;

    const target = navigationType === "POP" ? savedScroll.get(location.key) ?? 0 : 0;
    scrollToY(target);

    // Se a página ainda está montando (ex.: carregamento sob demanda),
    // tenta de novo nos próximos quadros até alcançar a posição.
    let frames = 0;
    let raf = 0;
    const settle = () => {
      if (Math.abs(window.scrollY - target) <= 1 || frames++ > 30) return;
      scrollToY(target);
      raf = requestAnimationFrame(settle);
    };
    raf = requestAnimationFrame(settle);

    const element = ref.current;
    const mm = gsap.matchMedia();
    if (element) {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" });
      });
    }
    return () => {
      cancelAnimationFrame(raf);
      mm.revert();
    };
  }, [location.key, location.pathname, navigationType]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return <div ref={ref}>{children}</div>;
};

export default RouteEffects;
