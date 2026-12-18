import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Rola para o topo e faz o fade-in a cada troca de rota (ScrollToTop +
// PageTransition da Iara num só componente).
const RouteEffects = ({ children }) => {
  const { pathname } = useLocation();
  const ref = useRef(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const element = ref.current;
    if (!element) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" });
    });
    return () => mm.revert();
  }, [pathname]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  return <div ref={ref}>{children}</div>;
};

export default RouteEffects;
