import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Projet } from "@/data/projects";
import { useReveal } from "@/hooks/useReveal";
import { formatMois } from "@/lib/utils";
import { Topology } from "./Topology";

/* Fiche technique : repère d'index, miniature de topologie, enonce et outils.
   Le survol souleve la carte de 2 px, les filets restent stables. */

export function ProjectCard({
  projet,
  rang,
  onOuvrir,
}: {
  projet: Projet;
  rang: number;
  onOuvrir: (projet: Projet) => void;
}) {
  const ref = useReveal<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className="reveal"
      style={{ "--delai": `${Math.min(rang * 40, 240)}ms` } as CSSProperties}
    >
      <button
        type="button"
        onClick={() => onOuvrir(projet)}
        className="bord-anime group flex h-full w-full flex-col border border-ink-600 bg-ink-800/55 text-left transition-[transform,border-color,background-color] duration-180 hover:-translate-y-0.5 hover:border-ink-400 hover:bg-ink-800 focus-visible:-translate-y-0.5"
        aria-label={`Ouvrir le dossier technique : ${projet.title}`}
      >
        {/* En-tete d'index */}
        <div className="flex items-center justify-between border-b border-ink-600 px-4 py-2">
          <span className="font-mono text-[0.64rem] tracking-[0.14em] text-faint uppercase">
            Index / {projet.index}
          </span>
          <span className="flex items-center gap-2.5">
            {!projet.reel && (
              <span className="border border-warn/35 px-1.5 py-px font-mono text-[0.58rem] tracking-[0.12em] text-warn uppercase">
                Gabarit
              </span>
            )}
            <span className="flex items-center gap-1.5 font-mono text-[0.64rem] tracking-[0.14em] text-link uppercase">
              <span className="pastille-vivante h-1.5 w-1.5 rounded-full bg-signal" />
              {projet.category}
            </span>
          </span>
        </div>

        {/* Miniature de topologie */}
        <div className="h-[132px] border-b border-ink-600 bg-ink-900/55">
          <Topology topologie={projet.topology} />
        </div>

        <div className="flex flex-1 flex-col px-4 py-4">
          <h3 className="text-[1.08rem] leading-snug font-600 text-chalk transition-colors duration-180 group-hover:text-signal">
            {projet.title}
          </h3>
          <p className="mt-2.5 line-clamp-3 flex-1 text-[0.86rem] leading-relaxed text-muted">
            {projet.summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {projet.tools.slice(0, 3).map(outil => (
              <li
                key={outil}
                className="border border-ink-500 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.08em] text-chalk-dim"
              >
                {outil}
              </li>
            ))}
            {projet.tools.length > 3 && (
              <li className="px-1.5 py-0.5 font-mono text-[0.6rem] text-faint">
                +{projet.tools.length - 3}
              </li>
            )}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-ink-700 pt-3">
            <span className="font-mono text-[0.62rem] tracking-[0.1em] text-faint uppercase">
              {formatMois(projet.date)} / {projet.difficulty}
            </span>
            <span className="flex items-center gap-1 font-mono text-[0.62rem] tracking-[0.1em] text-muted uppercase transition-colors duration-180 group-hover:text-signal">
              Ouvrir
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-180 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </button>
    </li>
  );
}
