import { cn } from "@/lib/utils";

/* Rail vertical d'archive : index de section, points de repère et mini curseur.
   Purement décoratif pour les lecteurs d'ecran — la navigation accessible
   reste celle de l'en-tete. */

export interface Repere {
  id: string;
  label: string;
}

export function ArchiveRail({
  reperes,
  actif,
}: {
  reperes: Repere[];
  actif: string;
}) {
  return (
    <aside
      className="pointer-events-none fixed top-0 left-0 z-30 hidden h-screen w-14 shrink-0 border-r border-ink-600 bg-ink-900/60 backdrop-blur-sm lg:block"
      aria-hidden="true"
    >
      <div className="flex h-full flex-col items-center justify-between py-5">
        <span className="font-mono text-[0.6rem] tracking-[0.2em] text-faint">
          N/A
        </span>

        <ol className="flex flex-col items-center gap-7">
          {reperes.map((repère, i) => {
            const estActif = repère.id === actif;
            return (
              <li key={repère.id} className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                    estActif ? "bg-signal" : "bg-ink-400"
                  )}
                />
                <span
                  className={cn(
                    "font-mono text-[0.6rem] tracking-[0.18em] transition-colors duration-200 [writing-mode:vertical-rl]",
                    estActif ? "text-chalk" : "text-faint"
                  )}
                >
                  {String(i + 1).padStart(2, "0")} {repère.label}
                </span>
              </li>
            );
          })}
        </ol>

        <span className="font-mono text-[0.6rem] text-signal">
          <span className="cursor-blink" />
        </span>
      </div>
    </aside>
  );
}
