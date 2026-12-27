import { ArrowDown } from "lucide-react";
import type { CSSProperties } from "react";

/* Hero en deux temps : enonce a gauche, chiffres de repérage a droite.
   Composition volontairement asymétrique, reliee par des filets. */

export interface Chiffre {
  valeur: string;
  label: string;
}

export function Hero({
  demo,
  chiffres,
}: {
  demo: boolean;
  chiffres: Chiffre[];
}) {
  return (
    <section id="haut" className="relative pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <p
              className="entree label mb-6 flex items-center gap-2.5"
              style={{ "--delai": "0ms" } as CSSProperties}
            >
              <span className="h-px w-7 bg-signal" />
              Index / 00 — Komlan Tometi · Archive ouverte
            </p>

            <h1
              className="entree text-[2.45rem] leading-[1.04] font-600 text-chalk sm:text-[3.4rem] lg:text-[3.9rem]"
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
                className="group inline-flex items-center gap-2.5 border border-signal/45 bg-signal/10 px-5 py-2.5 font-mono text-[0.76rem] tracking-[0.1em] text-signal uppercase transition-colors duration-180 hover:bg-signal/18"
              >
                Ouvrir le catalogue
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-180 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#profil"
                className="inline-flex items-center border border-ink-500 px-5 py-2.5 font-mono text-[0.76rem] tracking-[0.1em] text-muted uppercase transition-colors duration-180 hover:border-ink-400 hover:text-chalk"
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
                les fiches actuellement publiées sont des gabarits de
                démonstration. Les sujets sont des travaux pratiques standards,
                mais les résultats et les incidents décrits ne relatent pas un
                travail réellement effectué. Le parcours, les mini-projets et
                les dépôts présentés plus bas, eux, sont réels.
              </p>
            )}
          </div>

          {/* Chiffres de repérage */}
          <dl
            className="entree grid grid-cols-2 gap-px self-start border border-ink-600 bg-ink-600 lg:mt-3"
            style={{ "--delai": "100ms" } as CSSProperties}
          >
            {chiffres.map(chiffré => (
              <div key={chiffré.label} className="bg-ink-850 px-4 py-5">
                <dt className="label mb-2 block leading-snug">
                  {chiffré.label}
                </dt>
                <dd className="font-display text-[2.1rem] leading-none font-600 text-chalk">
                  {chiffré.valeur}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
