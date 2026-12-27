import { ArrowDown, Hand } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Globe } from "./Globe";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* Ouverture en deux temps : enonce a gauche, globe interactif a droite, et
   les chiffres de reperage en pied de colonne. Le globe est l'objet qui dit
   le mieux de quoi parle ce site — un reseau qui relie des points reels. */

export interface Chiffre {
  valeur: string;
  label: string;
}

export function Hero({
  demo,
  nbDemo,
  nbTotal,
  chiffres,
}: {
  demo: boolean;
  nbDemo: number;
  nbTotal: number;
  chiffres: Chiffre[];
}) {
  return (
    <section id="haut" className="relative pt-12 pb-20 sm:pt-16 sm:pb-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <p
              className="entree label mb-6 flex items-center gap-2.5"
              style={{ "--delai": "0ms" } as CSSProperties}
            >
              <span className="filet-anime h-px w-7 bg-signal/40" />
              Index / 00 — Komlan Tometi · Archive ouverte
            </p>

            <h1
              className="entree text-[2.45rem] leading-[1.04] font-600 text-chalk sm:text-[3.4rem] lg:text-[3.7rem]"
              style={{ "--delai": "40ms" } as CSSProperties}
            >
              Une bibliothèque de preuves techniques,
              <br className="hidden sm:block" />
              <span className="text-muted"> pas une vitrine.</span>
            </h1>

            <p
              className="entree mt-7 max-w-[54ch] text-[1.03rem] leading-relaxed text-chalk-dim"
              style={{ "--delai": "80ms" } as CSSProperties}
            >
              Chaque fiche expose la topologie, les commandes jouées, les
              résultats obtenus et les pannes rencontrées. Les difficultés sont
              documentées au même titre que les réussites, parce qu'elles disent
              davantage de la méthode.
            </p>

            <p
              className="entree mt-5 font-mono text-[0.84rem] text-signal"
              style={{ "--delai": "110ms" } as CSSProperties}
            >
              &gt; Chaque panne laisse une méthode.
            </p>

            <div
              className="entree mt-9 flex flex-wrap items-center gap-3"
              style={{ "--delai": "150ms" } as CSSProperties}
            >
              <a
                href="#catalogue"
                className="bord-anime group inline-flex items-center gap-2.5 border border-signal/45 bg-signal/10 px-5 py-2.5 font-mono text-[0.76rem] tracking-[0.1em] text-signal uppercase transition-colors duration-180 hover:bg-signal/18"
              >
                Ouvrir le catalogue
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-180 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#profil"
                className="bord-anime inline-flex items-center border border-ink-500 px-5 py-2.5 font-mono text-[0.76rem] tracking-[0.1em] text-muted uppercase transition-colors duration-180 hover:border-ink-400 hover:text-chalk"
              >
                Voir le profil
              </a>
            </div>

            {demo && (
              <p
                className="entree mt-7 max-w-[56ch] border-l-2 border-warn/45 pl-3.5 text-[0.84rem] leading-relaxed text-muted"
                style={{ "--delai": "190ms" } as CSSProperties}
              >
                <span className="font-mono text-[0.72rem] tracking-[0.12em] text-warn uppercase">
                  Note —{" "}
                </span>
                {nbDemo} des {nbTotal} fiches du catalogue sont encore des
                gabarits de démonstration, signalés comme tels sur chaque carte.
                Leurs sujets sont des travaux pratiques standards, mais les
                résultats et les incidents décrits ne relatent pas un travail
                réellement effectué. Les fiches non signalées, le parcours, les
                mini-projets et les dépôts présentés plus bas, eux, sont réels.
              </p>
            )}
          </div>

          {/* Globe interactif */}
          <div
            className="entree relative order-first lg:order-none"
            style={{ "--delai": "120ms" } as CSSProperties}
          >
            <Globe className="mx-auto aspect-square w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[460px]" />
            <p className="mt-1 flex items-center justify-center gap-2 font-mono text-[0.66rem] tracking-[0.12em] text-faint uppercase">
              <Hand className="h-3 w-3" aria-hidden="true" />
              Saisissez le globe pour le faire tourner
            </p>
          </div>
        </div>

        {/* Chiffres de reperage */}
        <dl
          className="entree mt-12 grid grid-cols-2 gap-px border border-ink-600 bg-ink-600 sm:grid-cols-4"
          style={{ "--delai": "220ms" } as CSSProperties}
        >
          {chiffres.map(chiffré => (
            <div
              key={chiffré.label}
              className="fiche-vivante bg-ink-850 px-4 py-5 hover:bg-ink-800"
            >
              <dt className="label mb-2 block leading-snug">{chiffré.label}</dt>
              <dd className="font-display text-[2.1rem] leading-none font-600 text-chalk">
                <Compteur valeur={chiffré.valeur} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* Compteur qui monte jusqu'a sa valeur a l'entree dans le champ de vision.
   Le nombre final reste dans le DOM accessible pendant tout le decompte. */
function Compteur({ valeur }: { valeur: string }) {
  const reduit = useReducedMotion();
  const cible = Number.parseInt(valeur, 10);
  const ref = useRef<HTMLSpanElement>(null);
  const [courant, setCourant] = useState(() =>
    reduit || Number.isNaN(cible) ? cible : 0
  );

  useEffect(() => {
    if (reduit || Number.isNaN(cible)) {
      setCourant(cible);
      return;
    }
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setCourant(cible);
      return;
    }

    let trame = 0;
    let depart = 0;
    const DUREE = 900;

    const animer = (horodatage: number) => {
      if (depart === 0) depart = horodatage;
      const t = Math.min(1, (horodatage - depart) / DUREE);
      // Sortie cubique : le compteur ralentit en approchant de sa valeur.
      const adouci = 1 - Math.pow(1 - t, 3);
      setCourant(Math.round(cible * adouci));
      if (t < 1) trame = requestAnimationFrame(animer);
    };

    const observateur = new IntersectionObserver(
      entrees => {
        if (!entrees.some(e => e.isIntersecting)) return;
        observateur.disconnect();
        trame = requestAnimationFrame(animer);
      },
      { threshold: 0.5 }
    );
    observateur.observe(element);

    return () => {
      observateur.disconnect();
      if (trame !== 0) cancelAnimationFrame(trame);
    };
  }, [cible, reduit]);

  if (Number.isNaN(cible)) return <span>{valeur}</span>;

  return (
    <span ref={ref}>
      <span className="sr-only">{valeur}</span>
      <span aria-hidden="true">
        {String(courant).padStart(valeur.length, "0")}
      </span>
    </span>
  );
}
