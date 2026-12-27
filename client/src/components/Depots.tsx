import { ArrowUpRight, Github, Lock } from "lucide-react";
import type { CSSProperties } from "react";
import { CONTACT, DEPOTS, FAMILLES_DEPOT, type Depot } from "@/data/profil";
import { TexteDecode } from "./TexteDecode";
import { useReveal } from "@/hooks/useReveal";

/* Releve des depots GitHub, groupes par famille. Un depot prive est affiche
   sans lien : annoncer une adresse qui renverra une page introuvable serait
   pire que de ne rien annoncer. */

export function Depots() {
  return (
    <section id="depots" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label mb-4 flex items-center gap-2.5">
              <span className="filet-anime h-px w-7 bg-signal/40" />
              Index / 04
            </p>
            <TexteDecode
              as="h2"
              texte="Dépôts GitHub"
              className="block text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.4rem]"
            />
          </div>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 self-start border border-ink-500 px-4 py-2.5 font-mono text-[0.72rem] tracking-[0.1em] text-muted uppercase transition-colors duration-180 hover:border-link/45 hover:text-chalk sm:self-auto"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Voir le compte
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-180 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="grid gap-12">
          {FAMILLES_DEPOT.map(famille => {
            const lot = DEPOTS.filter(d => d.famille === famille);
            if (lot.length === 0) return null;

            return (
              <div key={famille}>
                <p className="label mb-4 flex items-center gap-2.5">
                  <span className="filet-anime h-px w-7 bg-link/40" />
                  {famille}
                  <span className="text-faint">
                    / {String(lot.length).padStart(2, "0")}
                  </span>
                </p>

                <div className="grid gap-px border border-ink-600 bg-ink-600 md:grid-cols-2 xl:grid-cols-3">
                  {lot.map((depot, i) => (
                    <DepotCarte key={depot.id} depot={depot} rang={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DepotCarte({ depot, rang }: { depot: Depot; rang: number }) {
  const ref = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className="bord-anime fiche-vivante reveal flex flex-col bg-ink-850 px-5 py-5 hover:bg-ink-800"
      style={{ "--delai": `${Math.min(rang * 40, 200)}ms` } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-[0.86rem] leading-snug font-500 break-words text-chalk">
          {depot.nom}
        </h3>
        <span className="shrink-0 font-mono text-[0.62rem] tracking-[0.1em] text-faint uppercase">
          {depot.periode}
        </span>
      </div>

      <p className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-muted">
        {depot.resume}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {depot.pile.map(outil => (
          <li
            key={outil}
            className="border border-ink-500 px-2 py-0.5 font-mono text-[0.65rem] text-faint"
          >
            {outil}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink-700 pt-3.5">
        {depot.url && (
          <a
            href={depot.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.1em] text-link uppercase transition-opacity duration-180 hover:opacity-75"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Code
          </a>
        )}

        {depot.demo && (
          <a
            href={depot.demo}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.1em] text-signal uppercase transition-opacity duration-180 hover:opacity-75"
          >
            En ligne
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-180 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )}

        {depot.prive && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.1em] text-faint uppercase">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Dépôt privé
          </span>
        )}
      </div>
    </article>
  );
}
