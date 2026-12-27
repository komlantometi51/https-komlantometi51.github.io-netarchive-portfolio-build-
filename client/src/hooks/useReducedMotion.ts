import { useEffect, useState } from "react";

/**
 * Respecte prefers-reduced-motion et suit les changements de preference
 * sans rechargement de page.
 */
export function useReducedMotion(): boolean {
  const [réduit, setReduit] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduit(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return réduit;
}
