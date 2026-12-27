import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* =============================================================================
   TEXTE EN COURS DE DECODAGE
   -----------------------------------------------------------------------------
   Le titre apparait brouille puis se resout caractere par caractere, comme un
   flux qu'on dechiffre. L'effet se declenche une seule fois, a l'entree dans
   le champ de vision.

   Le texte final est present des le premier rendu dans le DOM accessible : le
   brouillage ne touche que la couche visuelle, jamais ce que lit un lecteur
   d'ecran ni ce qu'indexe un moteur de recherche.
   ========================================================================== */

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#@$%&*+=";
const DUREE_PAR_CARACTERE = 26; // ms

export function TexteDecode({
  texte,
  className,
  as: Balise = "span",
}: {
  texte: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3";
}) {
  const reduit = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [affiche, setAffiche] = useState(texte);
  const [enCours, setEnCours] = useState(false);

  useEffect(() => {
    if (reduit) {
      setAffiche(texte);
      return;
    }

    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    let trame = 0;
    let depart = 0;
    let lance = false;

    const animer = (horodatage: number) => {
      if (depart === 0) depart = horodatage;
      const ecoule = horodatage - depart;
      const resolus = Math.floor(ecoule / DUREE_PAR_CARACTERE);

      if (resolus >= texte.length) {
        setAffiche(texte);
        setEnCours(false);
        return;
      }

      let sortie = "";
      for (let i = 0; i < texte.length; i++) {
        const caractere = texte[i];
        if (i < resolus || caractere === " ") {
          sortie += caractere;
        } else {
          sortie += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
        }
      }
      setAffiche(sortie);
      trame = requestAnimationFrame(animer);
    };

    const observateur = new IntersectionObserver(
      entrees => {
        if (!entrees.some(e => e.isIntersecting) || lance) return;
        lance = true;
        observateur.disconnect();
        setEnCours(true);
        trame = requestAnimationFrame(animer);
      },
      { threshold: 0.4 }
    );

    observateur.observe(element);
    return () => {
      observateur.disconnect();
      if (trame !== 0) cancelAnimationFrame(trame);
    };
  }, [texte, reduit]);

  return (
    <Balise ref={ref as never} className={className}>
      {/* Lu par les technologies d'assistance et par les robots. */}
      <span className="sr-only">{texte}</span>
      <span
        aria-hidden="true"
        className={enCours ? "scramble-actif" : undefined}
      >
        {affiche}
      </span>
    </Balise>
  );
}
