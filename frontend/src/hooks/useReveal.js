import { useEffect, useRef } from "react";
import gsap from "gsap";

// Revela o elemento quando ele entra na tela. Com `stagger`, anima os filhos
// diretos um a um (grades de cards).
//
// Usa IntersectionObserver para DISPARAR (não depende de posições
// pré-calculadas, que ficam erradas quando fontes/imagens mudam o layout) e
// o GSAP só para ANIMAR. Sem suporte ou com "reduzir movimento", o conteúdo
// aparece direto — nunca fica escondido.
export const useReveal = ({ y = 28, duration = 0.7, stagger = 0, rootMargin = "0px 0px -10% 0px" } = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") return undefined;

    const targets = stagger ? Array.from(element.children) : [element];
    gsap.set(targets, { opacity: 0, y });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        gsap.to(targets, { opacity: 1, y: 0, duration, stagger, ease: "power3.out" });
        observer.disconnect();
      },
      { rootMargin }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      gsap.set(targets, { opacity: 1, y: 0 });
    };
  }, [y, duration, stagger, rootMargin]);

  return ref;
};
