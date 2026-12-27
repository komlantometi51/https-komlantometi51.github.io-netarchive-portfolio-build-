import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

export interface ContexteRendu {
  ctx: CanvasRenderingContext2D;
  /** Largeur et hauteur en pixels CSS, pas en pixels physiques. */
  largeur: number;
  hauteur: number;
  /** Secondes ecoulees depuis le premier rendu. */
  temps: number;
  /** Secondes ecoulees depuis le rendu precedent, bornees a 1/20 s. */
  delta: number;
  /** Faux lorsque l'utilisateur demande moins de mouvement. */
  anime: boolean;
}

/**
 * Boucle de rendu canvas partagee par le globe, le fond reseau et le flux de
 * code. Elle prend en charge :
 *
 * — la densite de pixels de l'ecran, bornee a 2 pour ne pas peindre quatre
 *   fois trop de pixels sur un telephone haut de gamme ;
 *   le canvas est redimensionne via ResizeObserver, sans ecouteur global ;
 * — l'arret du rendu lorsque l'onglet passe en arriere-plan ou que le canvas
 *   sort du champ : une animation invisible ne doit rien couter ;
 * — prefers-reduced-motion : un seul rendu, puis plus rien.
 *
 * Le rappel de dessin est garde dans une reference : le changer ne relance
 * jamais la boucle.
 */
export function useCanvasAnime<T extends HTMLCanvasElement>(
  dessiner: (c: ContexteRendu) => void,
  options: { actif?: boolean } = {}
) {
  const ref = useRef<T>(null);
  const dessinerRef = useRef(dessiner);
  dessinerRef.current = dessiner;

  const reduit = useReducedMotion();
  const actif = options.actif ?? true;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let largeur = 0;
    let hauteur = 0;
    let trame = 0;
    let debut = 0;
    let precedent = 0;
    let visible = true;

    const densite = () => Math.min(window.devicePixelRatio || 1, 2);

    const redimensionner = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const d = densite();
      largeur = rect.width;
      hauteur = rect.height;
      canvas.width = Math.round(largeur * d);
      canvas.height = Math.round(hauteur * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      rendre(precedent || performance.now(), true);
    };

    const rendre = (horodatage: number, forcé = false) => {
      if (largeur === 0 || hauteur === 0) return;
      if (debut === 0) debut = horodatage;
      const delta = precedent === 0 ? 0 : (horodatage - precedent) / 1000;
      precedent = horodatage;

      ctx.clearRect(0, 0, largeur, hauteur);
      dessinerRef.current({
        ctx,
        largeur,
        hauteur,
        temps: (horodatage - debut) / 1000,
        delta: forcé ? 0 : Math.min(delta, 0.05),
        anime: !reduit,
      });
    };

    const boucle = (horodatage: number) => {
      rendre(horodatage);
      trame = requestAnimationFrame(boucle);
    };

    const arreter = () => {
      if (trame !== 0) {
        cancelAnimationFrame(trame);
        trame = 0;
      }
    };

    const relancer = () => {
      if (trame !== 0) return;
      if (reduit || !actif || !visible || document.hidden) return;
      precedent = 0;
      trame = requestAnimationFrame(boucle);
    };

    const observateurTaille = new ResizeObserver(redimensionner);
    observateurTaille.observe(canvas);

    // Un canvas hors champ ne consomme rien : la boucle est suspendue.
    const observateurChamp =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            entrees => {
              visible = entrees.some(e => e.isIntersecting);
              if (visible) relancer();
              else arreter();
            },
            { rootMargin: "120px" }
          );
    observateurChamp?.observe(canvas);

    const surVisibilite = () => {
      if (document.hidden) arreter();
      else relancer();
    };
    document.addEventListener("visibilitychange", surVisibilite);

    redimensionner();
    relancer();

    return () => {
      arreter();
      observateurTaille.disconnect();
      observateurChamp?.disconnect();
      document.removeEventListener("visibilitychange", surVisibilite);
    };
  }, [reduit, actif]);

  return ref;
}
