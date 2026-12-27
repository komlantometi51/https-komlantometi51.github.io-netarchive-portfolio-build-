import { useRef } from "react";
import { useCanvasAnime, type ContexteRendu } from "@/hooks/useCanvasAnime";

/* =============================================================================
   FOND RESEAU
   -----------------------------------------------------------------------------
   Nappe de noeuds a la derive, relies des qu'ils se rapprochent, parcourue de
   paquets lumineux. Le fond respire derriere tout le site sans jamais passer
   devant le texte : opacites basses, aucune capture de pointeur.

   Le nombre de noeuds suit la surface reellement affichee, borne par le haut :
   un ecran large ne doit pas faire exploser le cout par trame, et un telephone
   n'a pas a peindre la densite d'un 27 pouces.
   ========================================================================== */

interface Noeud {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rayon: number;
}

interface Paquet {
  /** Index du noeud de depart et du noeud d'arrivee. */
  de: number;
  vers: number;
  avancement: number;
  vitesse: number;
}

const DISTANCE_LIAISON = 148;

export function FondReseau() {
  const etat = useRef<{
    noeuds: Noeud[];
    paquets: Paquet[];
    largeur: number;
    hauteur: number;
  }>({ noeuds: [], paquets: [], largeur: 0, hauteur: 0 });

  const dessiner = (c: ContexteRendu) => {
    const { ctx, largeur, hauteur, delta, anime } = c;
    const e = etat.current;

    // (Re)semis lorsque la surface change de maniere sensible.
    if (
      e.noeuds.length === 0 ||
      Math.abs(e.largeur - largeur) > 80 ||
      Math.abs(e.hauteur - hauteur) > 80
    ) {
      const cible = Math.min(96, Math.round((largeur * hauteur) / 20000));
      e.noeuds = Array.from({ length: cible }, () => ({
        x: Math.random() * largeur,
        y: Math.random() * hauteur,
        vx: (Math.random() - 0.5) * 11,
        vy: (Math.random() - 0.5) * 11,
        rayon: 0.7 + Math.random() * 1.5,
      }));
      e.paquets = [];
      e.largeur = largeur;
      e.hauteur = hauteur;
    }

    const noeuds = e.noeuds;

    // --- Derive -------------------------------------------------------------
    if (anime) {
      for (const n of noeuds) {
        n.x += n.vx * delta;
        n.y += n.vy * delta;
        if (n.x < -20) n.x = largeur + 20;
        if (n.x > largeur + 20) n.x = -20;
        if (n.y < -20) n.y = hauteur + 20;
        if (n.y > hauteur + 20) n.y = -20;
      }
    }

    // --- Liaisons -----------------------------------------------------------
    ctx.lineWidth = 1;
    for (let i = 0; i < noeuds.length; i++) {
      const a = noeuds[i];
      if (!a) continue;
      for (let j = i + 1; j < noeuds.length; j++) {
        const b = noeuds[j];
        if (!b) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > DISTANCE_LIAISON * DISTANCE_LIAISON) continue;
        const proximite = 1 - Math.sqrt(d2) / DISTANCE_LIAISON;
        ctx.strokeStyle = `rgba(82, 201, 223, ${(proximite * 0.17).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // --- Noeuds -------------------------------------------------------------
    ctx.fillStyle = "rgba(138, 147, 152, 0.32)";
    ctx.beginPath();
    for (const n of noeuds) {
      ctx.moveTo(n.x + n.rayon, n.y);
      ctx.arc(n.x, n.y, n.rayon, 0, Math.PI * 2);
    }
    ctx.fill();

    if (!anime || noeuds.length < 2) return;

    // --- Paquets ------------------------------------------------------------
    // Quelques transits simultanes seulement : le fond doit se remarquer sans
    // se faire regarder.
    if (e.paquets.length < 7 && Math.random() < delta * 2.4) {
      const de = Math.floor(Math.random() * noeuds.length);
      let vers = Math.floor(Math.random() * noeuds.length);
      if (vers === de) vers = (vers + 1) % noeuds.length;
      e.paquets.push({
        de,
        vers,
        avancement: 0,
        vitesse: 0.22 + Math.random() * 0.4,
      });
    }

    e.paquets = e.paquets.filter(p => {
      p.avancement += p.vitesse * delta;
      if (p.avancement >= 1) return false;

      const a = noeuds[p.de];
      const b = noeuds[p.vers];
      if (!a || !b) return false;

      const x = a.x + (b.x - a.x) * p.avancement;
      const y = a.y + (b.y - a.y) * p.avancement;
      // Fondu aux deux extremites : le paquet apparait et disparait en route.
      const opacite = Math.sin(p.avancement * Math.PI) * 0.55;

      ctx.strokeStyle = `rgba(184, 240, 90, ${(opacite * 0.45).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.fillStyle = `rgba(184, 240, 90, ${opacite.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.9, 0, Math.PI * 2);
      ctx.fill();
      return true;
    });
  };

  const ref = useCanvasAnime<HTMLCanvasElement>(dessiner);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
