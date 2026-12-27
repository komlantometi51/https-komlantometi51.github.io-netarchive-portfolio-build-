import * as Dialog from "@radix-ui/react-dialog";
import { AlertTriangle, CheckCircle2, Download, Wrench, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Projet } from "@/data/projects";
import { exporterFichePdf } from "@/lib/pdf";
import { formatMois } from "@/lib/utils";
import { CommandBlock } from "./CommandBlock";
import { Topology } from "./Topology";

/* Le dossier technique entre depuis la droite. Radix gere le piège de focus,
   la fermeture par Échap et l'inertie du contenu sous-jacent. */

export function ProjectDrawer({
  projet,
  onClose,
}: {
  projet: Projet | null;
  onClose: () => void;
}) {
  const [exportEnCours, setExportEnCours] = useState(false);
  const [erreurExport, setErreurExport] = useState(false);
  const ouvert = projet !== null;

  const exporter = async () => {
    if (!projet || exportEnCours) return;
    setExportEnCours(true);
    try {
      await exporterFichePdf(projet);
    } catch {
      setErreurExport(true);
      window.setTimeout(() => setErreurExport(false), 3200);
    } finally {
      setExportEnCours(false);
    }
  };

  return (
    <Dialog.Root open={ouvert} onOpenChange={o => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink-900/80 backdrop-blur-[2px] data-[state=closed]:animate-[na-fade-out_200ms_ease] data-[state=open]:animate-[na-fade-in_260ms_ease]" />

        <Dialog.Content
          className="fixed top-0 right-0 z-50 flex h-dvh w-full flex-col border-l border-ink-600 bg-ink-850 shadow-2xl outline-none sm:max-w-[640px] lg:max-w-[760px] data-[state=closed]:animate-[na-slide-out_200ms_ease] data-[state=open]:animate-[na-slide-in_260ms_cubic-bezier(0.22,0.61,0.36,1)]"
          aria-describedby="fiche-résumé"
        >
          {/* En-tete du dossier */}
          <div className="flex items-start justify-between gap-5 border-b border-ink-600 px-5 py-4 sm:px-7">
            <div className="min-w-0">
              <p className="label mb-2">
                Dossier / {projet?.index} — {projet?.category}
              </p>
              <Dialog.Title className="text-[1.3rem] leading-snug font-600 text-chalk sm:text-[1.55rem]">
                {projet?.title}
              </Dialog.Title>
            </div>
            <Dialog.Close
              className="-mt-1 shrink-0 border border-ink-500 p-1.5 text-muted transition-colors duration-150 hover:border-ink-400 hover:text-chalk"
              aria-label="Fermer le dossier technique"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {projet && (
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
              {/* Métadonnées */}
              <dl className="mb-7 grid grid-cols-2 gap-px border border-ink-600 bg-ink-600 sm:grid-cols-4">
                {[
                  { k: "Domaine", v: projet.category },
                  { k: "Niveau", v: projet.difficulty },
                  { k: "Période", v: formatMois(projet.date) },
                  { k: "Étapes", v: String(projet.steps.length) },
                ].map(item => (
                  <div key={item.k} className="bg-ink-850 px-3 py-2.5">
                    <dt className="label mb-1 block">{item.k}</dt>
                    <dd className="font-mono text-[0.78rem] text-chalk-dim">
                      {item.v}
                    </dd>
                  </div>
                ))}
              </dl>

              <p
                id="fiche-résumé"
                className="mb-7 text-[0.95rem] leading-relaxed text-chalk-dim"
              >
                {projet.summary}
              </p>

              <Section titre="Objectif">
                <p className="text-[0.9rem] leading-relaxed text-chalk-dim">
                  {projet.objective}
                </p>
              </Section>

              <Section titre="Topologie">
                {/* Quand la fiche porte le schema d'origine, c'est lui qui est
                    montre : le trace vectoriel n'en serait qu'une redite. Il
                    reste la vignette de la carte et le schema du PDF, ou une
                    image de cette finesse serait illisible. */}
                {!projet.schema && (
                  <div className="h-[230px] border border-ink-600 bg-ink-900/60 sm:h-[280px]">
                    <Topology topologie={projet.topology} detaille />
                  </div>
                )}
                {projet.schema && (
                  <figure>
                    <a
                      href={projet.schema.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-ink-600 bg-white"
                    >
                      <img
                        src={projet.schema.src}
                        alt={projet.schema.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full"
                      />
                    </a>
                    {projet.schema.caption && (
                      <figcaption className="mt-2 font-mono text-[0.68rem] tracking-[0.06em] text-muted">
                        {projet.schema.caption} Cliquer pour agrandir.
                      </figcaption>
                    )}
                  </figure>
                )}
              </Section>

              <Section titre="Outils">
                <ul className="flex flex-wrap gap-1.5">
                  {projet.tools.map(outil => (
                    <li
                      key={outil}
                      className="border border-ink-500 px-2 py-1 font-mono text-[0.68rem] tracking-[0.06em] text-chalk-dim"
                    >
                      {outil}
                    </li>
                  ))}
                </ul>
              </Section>

              <Section titre="Démarche">
                <ol className="space-y-2.5">
                  {projet.steps.map((étape, i) => (
                    <li key={i} className="flex gap-3.5">
                      <span className="mt-0.5 shrink-0 font-mono text-[0.68rem] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.9rem] leading-relaxed text-chalk-dim">
                        {étape}
                      </span>
                    </li>
                  ))}
                </ol>
              </Section>

              <div className="mb-8">
                <CommandBlock commandes={projet.commands} actif={ouvert} />
              </div>

              <Section titre="Résultats">
                {projet.results.length === 0 ? (
                  <p className="text-[0.88rem] leading-relaxed text-muted">
                    Les résultats de ce travail n'ont pas encore été reportés
                    ici.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {projet.results.map((résultat, i) => (
                      <li key={i} className="flex gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal"
                          aria-hidden="true"
                        />
                        <span className="text-[0.9rem] leading-relaxed text-chalk-dim">
                          {résultat}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>

              {projet.challenges.length === 0 &&
              projet.solutions.length === 0 ? (
                <Section titre="Difficultés">
                  <p className="text-[0.88rem] leading-relaxed text-muted">
                    Aucun incident n'a été consigné pour ce travail. Plutôt que
                    d'en inventer un, la rubrique reste vide : elle sera
                    complétée à partir des notes de séance.
                  </p>
                </Section>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  <Section titre="Difficultés">
                    <ul className="space-y-2">
                      {projet.challenges.map((difficulté, i) => (
                        <li key={i} className="flex gap-3">
                          <AlertTriangle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn"
                            aria-hidden="true"
                          />
                          <span className="text-[0.88rem] leading-relaxed text-chalk-dim">
                            {difficulté}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>

                  <Section titre="Solutions">
                    <ul className="space-y-2">
                      {projet.solutions.map((solution, i) => (
                        <li key={i} className="flex gap-3">
                          <Wrench
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-link"
                            aria-hidden="true"
                          />
                          <span className="text-[0.88rem] leading-relaxed text-chalk-dim">
                            {solution}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                </div>
              )}
            </div>
          )}

          {/* Pied d'action */}
          <div className="flex items-center justify-between gap-4 border-t border-ink-600 bg-ink-900/55 px-5 py-3.5 sm:px-7">
            <span className="label truncate" role="status" aria-live="polite">
              {erreurExport
                ? "Export indisponible — réessayez"
                : projet
                  ? `ID / ${projet.id}`
                  : ""}
            </span>
            <button
              type="button"
              onClick={exporter}
              disabled={exportEnCours}
              className="flex shrink-0 items-center gap-2 border border-signal/45 bg-signal/10 px-4 py-2 font-mono text-[0.7rem] tracking-[0.1em] text-signal uppercase transition-colors duration-180 hover:bg-signal/18 disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {exportEnCours ? "Export…" : "Exporter la fiche"}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Section({
  titre,
  children,
}: {
  titre: string;

  children: ReactNode;
}) {
  return (
    <section className="mb-8">
      <h4 className="label mb-2.5">{titre}</h4>
      <div className="hairline mb-3.5" />
      {children}
    </section>
  );
}
