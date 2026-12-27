import { useEffect, useMemo, useRef, useState } from "react";
import { decoderTerre } from "@/data/terre";
import { useCanvasAnime, type ContexteRendu } from "@/hooks/useCanvasAnime";

/* =============================================================================
   GLOBE INTERACTIF
   -----------------------------------------------------------------------------
   Projection orthographique d'une sphere en canvas 2D. Aucune librairie 3D :
   le semis de points terrestres est pre-calcule (voir data/terre.ts) et seule
   la rotation est faite a l'execution, ce qui tient largement dans le budget
   d'une trame meme sur telephone.

   Interaction : la sphere se saisit a la souris ou au doigt, conserve son
   elan a la relache, puis reprend sa rotation propre. Au clavier, les
   fleches la font tourner — un globe qui ne repondrait qu'a la souris serait
   un contenu inaccessible.
   ========================================================================== */

const RAD = Math.PI / 180;

interface Site {
  nom: string;
  lat: number;
  lon: number;
  /** Le noeud d'origine, d'ou partent toutes les liaisons. */
  origine?: boolean;
}

const SITES: Site[] = [
  { nom: "Lomé", lat: 6.13, lon: 1.22, origine: true },
  { nom: "Paris", lat: 48.86, lon: 2.35 },
  { nom: "Londres", lat: 51.51, lon: -0.13 },
  { nom: "New York", lat: 40.71, lon: -74.01 },
  { nom: "São Paulo", lat: -23.55, lon: -46.63 },
  { nom: "Johannesburg", lat: -26.2, lon: 28.05 },
  { nom: "Dubaï", lat: 25.2, lon: 55.27 },
  { nom: "Singapour", lat: 1.35, lon: 103.82 },
  { nom: "Tokyo", lat: 35.68, lon: 139.69 },
];

/** Coordonnees geographiques vers vecteur unitaire. */
function versVecteur(lat: number, lon: number): [number, number, number] {
  const cl = Math.cos(lat * RAD);
  return [
    cl * Math.cos(lon * RAD),
    Math.sin(lat * RAD),
    cl * Math.sin(lon * RAD),
  ];
}

/** Interpolation sur le grand cercle : le chemin le plus court sur la sphere. */
function interpolerGrandCercle(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const produit = Math.max(
    -1,
    Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  );
  const angle = Math.acos(produit);
  if (angle < 1e-6) return a;
  const s = Math.sin(angle);
  const ka = Math.sin((1 - t) * angle) / s;
  const kb = Math.sin(t * angle) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

/** Applique le lacet puis le tangage de la camera a un vecteur du globe. */
function tourner(
  v: [number, number, number],
  cosLacet: number,
  sinLacet: number,
  cosTangage: number,
  sinTangage: number
): [number, number, number] {
  const x = v[0] * cosLacet + v[2] * sinLacet;
  const z = -v[0] * sinLacet + v[2] * cosLacet;
  const y = v[1] * cosTangage - z * sinTangage;
  const z2 = v[1] * sinTangage + z * cosTangage;
  return [x, y, z2];
}

export function Globe({ className }: { className?: string }) {
  const terre = useMemo(() => decoderTerre(), []);

  /** Chaque site porte directement son vecteur : plus d'acces par index
   *  croise entre deux tableaux, donc plus de desynchronisation possible. */
  const sites = useMemo(
    () => SITES.map(s => ({ ...s, vecteur: versVecteur(s.lat, s.lon) })),
    []
  );

  const liaisons = useMemo(() => {
    const origine = sites.find(s => s.origine);
    if (!origine) return [];
    return sites
      .filter(s => !s.origine)
      .map((cible, i) => ({
        depart: origine.vecteur,
        arrivee: cible.vecteur,
        /** Decalage de phase : les paquets ne partent pas tous ensemble. */
        phase: (i * 0.37) % 1,
        duree: 3.4 + ((i * 7) % 5) * 0.55,
      }));
  }, [sites]);

  // Etat de camera garde hors de React : il change a chaque trame.
  const camera = useRef({
    lacet: -0.35,
    tangage: -0.32,
    vitesseLacet: 0,
    vitesseTangage: 0,
    saisi: false,
  });
  const [saisi, setSaisi] = useState(false);

  const dessiner = (c: ContexteRendu) => {
    const { ctx, largeur, hauteur, temps, delta, anime } = c;
    const cam = camera.current;

    // --- Avancement de la camera -------------------------------------------
    if (anime) {
      if (!cam.saisi) {
        // Rotation propre, a laquelle s'ajoute l'elan residuel du geste.
        cam.lacet += 0.075 * delta;
        cam.lacet += cam.vitesseLacet * delta;
        cam.tangage += cam.vitesseTangage * delta;
        const frein = Math.pow(0.0015, delta);
        cam.vitesseLacet *= frein;
        cam.vitesseTangage *= frein;
        // Le tangage revient doucement a l'horizontale.
        cam.tangage += (-0.32 - cam.tangage) * Math.min(1, delta * 0.35);
      }
    }
    cam.tangage = Math.max(-1.1, Math.min(1.1, cam.tangage));

    const cx = largeur / 2;
    const cy = hauteur / 2;
    const rayon =
      Math.min(largeur, hauteur) / 2 - Math.min(largeur, hauteur) * 0.09;
    if (rayon <= 0) return;

    const cosLacet = Math.cos(cam.lacet);
    const sinLacet = Math.sin(cam.lacet);
    const cosTangage = Math.cos(cam.tangage);
    const sinTangage = Math.sin(cam.tangage);

    const projeter = (v: [number, number, number]) => {
      const r = tourner(v, cosLacet, sinLacet, cosTangage, sinTangage);
      return { x: cx + r[0] * rayon, y: cy - r[1] * rayon, z: r[2] };
    };

    // --- Halo d'atmosphere --------------------------------------------------
    const halo = ctx.createRadialGradient(
      cx,
      cy,
      rayon * 0.82,
      cx,
      cy,
      rayon * 1.16
    );
    halo.addColorStop(0, "rgba(82, 201, 223, 0)");
    halo.addColorStop(0.55, "rgba(82, 201, 223, 0.10)");
    halo.addColorStop(1, "rgba(82, 201, 223, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, rayon * 1.16, 0, Math.PI * 2);
    ctx.fill();

    // --- Disque de la sphere ------------------------------------------------
    const corps = ctx.createRadialGradient(
      cx - rayon * 0.35,
      cy - rayon * 0.35,
      rayon * 0.1,
      cx,
      cy,
      rayon
    );
    corps.addColorStop(0, "rgba(22, 32, 36, 0.92)");
    corps.addColorStop(1, "rgba(8, 10, 11, 0.96)");
    ctx.fillStyle = corps;
    ctx.beginPath();
    ctx.arc(cx, cy, rayon, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(82, 201, 223, 0.22)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // --- Graticule : paralleles et meridiens --------------------------------
    ctx.strokeStyle = "rgba(82, 201, 223, 0.09)";
    ctx.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let leve = true;
      for (let lon = -180; lon <= 180; lon += 4) {
        const p = projeter(versVecteur(lat, lon));
        if (p.z <= 0) {
          leve = true;
          continue;
        }
        if (leve) {
          ctx.moveTo(p.x, p.y);
          leve = false;
        } else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let leve = true;
      for (let lat = -90; lat <= 90; lat += 4) {
        const p = projeter(versVecteur(lat, lon));
        if (p.z <= 0) {
          leve = true;
          continue;
        }
        if (leve) {
          ctx.moveTo(p.x, p.y);
          leve = false;
        } else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // --- Terres emergees ----------------------------------------------------
    // Un seul remplissage par palier d'eclairement : neuf appels de dessin
    // au lieu de trois mille.
    const paliers = 5;
    const seaux: number[][] = Array.from({ length: paliers }, () => []);
    const taille = Math.max(1, rayon * 0.0105);

    for (let i = 0; i < terre.length; i += 2) {
      const p = projeter(
        versVecteur(terre[i + 1] as number, terre[i] as number)
      );
      if (p.z <= 0.015) continue;
      const palier = Math.min(paliers - 1, Math.floor(p.z * paliers));
      seaux[palier]?.push(p.x, p.y);
    }

    seaux.forEach((liste, n) => {
      if (liste.length === 0) return;
      const intensite = 0.16 + (n / (paliers - 1)) * 0.52;
      ctx.fillStyle = `rgba(184, 240, 90, ${intensite.toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < liste.length; i += 2) {
        const x = liste[i] as number;
        const y = liste[i + 1] as number;
        ctx.moveTo(x + taille, y);
        ctx.arc(x, y, taille, 0, Math.PI * 2);
      }
      ctx.fill();
    });

    // --- Liaisons et paquets en transit -------------------------------------
    const ECHANTILLONS = 48;
    for (const liaison of liaisons) {
      // Trace de la liaison
      ctx.beginPath();
      ctx.strokeStyle = "rgba(82, 201, 223, 0.28)";
      ctx.lineWidth = 1;
      let leve = true;
      for (let s = 0; s <= ECHANTILLONS; s++) {
        const p = projeter(
          interpolerGrandCercle(
            liaison.depart,
            liaison.arrivee,
            s / ECHANTILLONS
          )
        );
        if (p.z <= 0) {
          leve = true;
          continue;
        }
        if (leve) {
          ctx.moveTo(p.x, p.y);
          leve = false;
        } else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      if (!anime) continue;

      // Paquet : une tete lumineuse suivie d'une courte traine.
      const avancement =
        (((temps / liaison.duree + liaison.phase) % 1) + 1) % 1;
      for (let q = 0; q < 7; q++) {
        const t = avancement - q * 0.018;
        if (t < 0 || t > 1) continue;
        const p = projeter(
          interpolerGrandCercle(liaison.depart, liaison.arrivee, t)
        );
        if (p.z <= 0) continue;
        const opacite = (1 - q / 7) * 0.9;
        ctx.fillStyle = `rgba(184, 240, 90, ${opacite.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(
          p.x,
          p.y,
          Math.max(0.8, rayon * (0.013 - q * 0.0013)),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }

    // --- Sites --------------------------------------------------------------
    ctx.font = `500 ${Math.max(8, rayon * 0.055)}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = "middle";

    sites.forEach(site => {
      const p = projeter(site.vecteur);
      if (p.z <= 0.02) return;
      const couleur = site.origine ? "184, 240, 90" : "82, 201, 223";
      const profondeur = Math.min(1, p.z * 1.5);

      if (site.origine && anime) {
        // Pulsation : une onde qui part du noeud d'origine.
        const phase = (temps % 2.4) / 2.4;
        ctx.strokeStyle = `rgba(${couleur}, ${((1 - phase) * 0.5 * profondeur).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rayon * (0.02 + phase * 0.1), 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = `rgba(${couleur}, ${(0.95 * profondeur).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rayon * (site.origine ? 0.019 : 0.012), 0, Math.PI * 2);
      ctx.fill();

      if (site.origine || p.z > 0.55) {
        // L'etiquette se pose a droite du point, sauf si elle sortirait du
        // canvas : elle bascule alors a gauche plutot que d'etre tronquee.
        const largeurTexte = ctx.measureText(site.nom).width;
        const marge = rayon * 0.035;
        const aDroite = p.x + marge + largeurTexte < largeur - 4;
        ctx.fillStyle = `rgba(233, 237, 239, ${(0.72 * profondeur).toFixed(3)})`;
        ctx.textAlign = aDroite ? "left" : "right";
        ctx.fillText(site.nom, p.x + (aDroite ? marge : -marge), p.y);
        ctx.textAlign = "left";
      }
    });
  };

  const refCanvas = useCanvasAnime<HTMLCanvasElement>(dessiner);

  // --- Saisie a la souris, au doigt et au clavier ---------------------------
  useEffect(() => {
    const canvas = refCanvas.current;
    if (!canvas) return;

    let pointeur: number | null = null;
    let dernierX = 0;
    let dernierY = 0;
    let dernierTemps = 0;

    const sensibilite = () => 2.6 / Math.max(160, canvas.clientWidth);

    const onDown = (e: PointerEvent) => {
      pointeur = e.pointerId;
      camera.current.saisi = true;
      camera.current.vitesseLacet = 0;
      camera.current.vitesseTangage = 0;
      dernierX = e.clientX;
      dernierY = e.clientY;
      dernierTemps = e.timeStamp;
      canvas.setPointerCapture(e.pointerId);
      setSaisi(true);
    };

    const onMove = (e: PointerEvent) => {
      if (pointeur !== e.pointerId) return;
      const k = sensibilite();
      const dx = e.clientX - dernierX;
      const dy = e.clientY - dernierY;
      const dt = Math.max(1, e.timeStamp - dernierTemps) / 1000;

      camera.current.lacet += dx * k;
      camera.current.tangage -= dy * k;
      camera.current.tangage = Math.max(
        -1.1,
        Math.min(1.1, camera.current.tangage)
      );
      // Vitesse instantanee, bornee pour qu'un geste brusque ne parte pas en vrille.
      camera.current.vitesseLacet = Math.max(-6, Math.min(6, (dx * k) / dt));
      camera.current.vitesseTangage = Math.max(-6, Math.min(6, (-dy * k) / dt));

      dernierX = e.clientX;
      dernierY = e.clientY;
      dernierTemps = e.timeStamp;
    };

    const onUp = (e: PointerEvent) => {
      if (pointeur !== e.pointerId) return;
      pointeur = null;
      camera.current.saisi = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      setSaisi(false);
    };

    const onKey = (e: KeyboardEvent) => {
      const pas = 0.18;
      switch (e.key) {
        case "ArrowLeft":
          camera.current.lacet -= pas;
          break;
        case "ArrowRight":
          camera.current.lacet += pas;
          break;
        case "ArrowUp":
          camera.current.tangage = Math.min(1.1, camera.current.tangage + pas);
          break;
        case "ArrowDown":
          camera.current.tangage = Math.max(-1.1, camera.current.tangage - pas);
          break;
        default:
          return;
      }
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("keydown", onKey);

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("keydown", onKey);
    };
  }, [refCanvas]);

  return (
    <div className={className}>
      <canvas
        ref={refCanvas}
        tabIndex={0}
        role="img"
        aria-label="Globe terrestre interactif : les liaisons réseau rayonnent depuis Lomé. Faites-le tourner en le saisissant, ou avec les touches fléchées."
        className="block h-full w-full touch-none rounded-full outline-offset-4"
        style={{ cursor: saisi ? "grabbing" : "grab" }}
      />
    </div>
  );
}
