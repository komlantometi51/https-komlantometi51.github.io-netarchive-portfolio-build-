import { useEffect, useRef } from "react";

/**
 * Ajoute la classe « est-visible » lorsque l'element entre dans la fenêtre.
 * Remplace une librairie d'animation : aucun rendu React n'est déclenche.
 * Si IntersectionObserver manque, l'element est révélé d'emblee.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("est-visible");
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("est-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
