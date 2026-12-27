import type { CSSProperties } from "react";
import { CURSUS, TRAVAUX } from "@/data/profil";
import { TexteDecode } from "./TexteDecode";
import { useReveal } from "@/hooks/useReveal";

/* Parcours academique en deux temps :
   — une frise verticale des semestres et des modules suivis ;
   — le detail des mini-projets et travaux pratiques menes en cours. */

export function Cursus() {
  return (
    <section id="parcours" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label mb-4 flex items-center gap-2.5">
              <span className="filet-anime h-px w-7 bg-signal/40" />
              Index / 02
            </p>
            <TexteDecode
              as="h2"
              texte="Parcours et travaux d'école"
              className="block text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.4rem]"
            />
          </div>
          <p className="max-w-[40ch] text-[0.88rem] leading-relaxed text-muted">
            Les modules suivis, puis les mini-projets et travaux pratiques qui
            les ont mis à l'épreuve sur de vraies machines.
          </p>
        </div>

        {/* Frise des semestres */}
        <ol className="relative border-l border-ink-600 pl-6 sm:pl-8">
          {CURSUS.map((etape, i) => (
            <EtapeItem key={etape.id} rang={i}>
              <span
                className="pastille-vivante absolute top-[0.3rem] -left-[1.8125rem] h-2.5 w-2.5 rounded-full bg-signal sm:-left-[2.3125rem]"
                aria-hidden="true"
              />
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-signal uppercase">
                {etape.periode}
              </p>
              <h3 className="mt-2 text-[1.15rem] leading-snug font-600 text-chalk">
                {etape.titre}
              </h3>
              <p className="mt-2.5 max-w-[62ch] text-[0.9rem] leading-relaxed text-muted">
                {etape.texte}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {etape.modules.map(module => (
                  <li
                    key={module}
                    className="border border-ink-500 bg-ink-800/60 px-2.5 py-1 font-mono text-[0.69rem] leading-snug text-chalk-dim"
                  >
                    {module}
                  </li>
                ))}
              </ul>
            </EtapeItem>
          ))}
        </ol>

        {/* Mini-projets et travaux pratiques */}
        <div className="mt-16">
          <p className="label mb-5 flex items-center gap-2.5">
            <span className="filet-anime h-px w-7 bg-link/40" />
            Mini-projets et travaux pratiques
          </p>

          <div className="grid gap-px border border-ink-600 bg-ink-600 lg:grid-cols-2">
            {TRAVAUX.map((travail, i) => (
              <TravailCarte key={travail.id} rang={i}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-signal">
                    {travail.index}
                  </span>
                  <span className="flex items-center gap-2.5">
                    {travail.statut && (
                      <span className="border border-signal/35 px-1.5 py-px font-mono text-[0.58rem] tracking-[0.12em] text-signal uppercase">
                        {travail.statut}
                      </span>
                    )}
                    <span className="font-mono text-[0.62rem] tracking-[0.12em] text-faint uppercase">
                      {travail.domaine}
                    </span>
                  </span>
                </div>

                <h3 className="mt-3.5 text-[1.12rem] leading-snug font-600 text-chalk">
                  {travail.titre}
                </h3>
                <p className="mt-1.5 font-mono text-[0.7rem] leading-snug text-link">
                  {travail.cadre}
                </p>

                <p className="mt-3.5 text-[0.89rem] leading-relaxed text-chalk-dim">
                  {travail.resume}
                </p>

                <ul className="mt-4 grid gap-2">
                  {travail.points.map(point => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-[0.85rem] leading-relaxed text-muted"
                    >
                      <span
                        className="mt-[0.55em] h-px w-2.5 shrink-0 bg-signal/60"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {travail.schema && (
                  <figure className="mt-5">
                    <a
                      href={travail.schema.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-ink-600 bg-white"
                    >
                      <img
                        src={travail.schema.src}
                        alt={travail.schema.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full"
                      />
                    </a>
                    <figcaption className="mt-2 font-mono text-[0.66rem] text-muted">
                      {travail.schema.caption}{" "}
                      Cliquer pour agrandir.
                    </figcaption>
                    {travail.schema.href && (
                      <details className="mt-3 border border-ink-600 bg-ink-850/60">
                        <summary className="cursor-pointer px-3 py-2 font-mono text-[0.68rem] tracking-[0.1em] text-signal uppercase">
                          Afficher le dossier complet
                        </summary>
                        <a
                          href={travail.schema.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-white"
                        >
                          <img
                            src={travail.schema.href}
                            alt={`Dossier complet : ${travail.titre}`}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full"
                          />
                        </a>
                      </details>
                    )}
                  </figure>
                )}

                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-ink-700 pt-4">
                  {travail.pile.map(outil => (
                    <li
                      key={outil}
                      className="border border-ink-500 px-2 py-0.5 font-mono text-[0.66rem] text-faint"
                    >
                      {outil}
                    </li>
                  ))}
                </ul>
              </TravailCarte>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EtapeItem({
  rang,
  children,
}: {
  rang: number;
  children: React.ReactNode;
}) {
  const ref = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className="reveal relative pb-10 last:pb-0"
      style={{ "--delai": `${Math.min(rang * 60, 240)}ms` } as CSSProperties}
    >
      {children}
    </li>
  );
}

function TravailCarte({
  rang,
  children,
}: {
  rang: number;
  children: React.ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className="bord-anime fiche-vivante reveal bg-ink-850 px-5 py-6 hover:bg-ink-800 sm:px-6"
      style={{ "--delai": `${Math.min(rang * 40, 200)}ms` } as CSSProperties}
    >
      {children}
    </article>
  );
}
