import { Search, X } from "lucide-react";
import { CATEGORIES, type Categorie } from "@/data/projects";
import { cn } from "@/lib/utils";

/* Filtre par categorie et recherche textuelle, combinables.
   Le commutateur est net : contraste et signal lime, sans mouvement gratuit. */

interface Props {
  requete: string;
  onRequete: (valeur: string) => void;
  categorie: Categorie | "Toutes";
  onCategorie: (valeur: Categorie | "Toutes") => void;
  nbResultats: number;
  nbTotal: number;
}

export function FilterBar({
  requete,
  onRequete,
  categorie,
  onCategorie,
  nbResultats,
  nbTotal,
}: Props) {
  const options: Array<Categorie | "Toutes"> = ["Toutes", ...CATEGORIES];
  const filtre = requete.trim() !== "" || categorie !== "Toutes";

  return (
    <div className="mb-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtrer par domaine"
        >
          {options.map(option => {
            const actif = option === categorie;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onCategorie(option)}
                aria-pressed={actif}
                className={cn(
                  "border px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.1em] uppercase transition-colors duration-150",
                  actif
                    ? "border-signal/55 bg-signal/12 text-signal"
                    : "border-ink-600 text-muted hover:border-ink-400 hover:text-chalk-dim"
                )}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="relative lg:w-[290px]">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-faint"
            aria-hidden="true"
          />
          <input
            type="search"
            value={requete}
            onChange={e => onRequete(e.target.value)}
            placeholder="Rechercher un TP, un outil…"
            aria-label="Rechercher dans le catalogue"
            className="w-full border border-ink-600 bg-ink-800 py-2 pr-9 pl-9 font-mono text-[0.78rem] text-chalk placeholder:text-faint focus:border-link/50 focus:outline-none"
          />
          {requete !== "" && (
            <button
              type="button"
              onClick={() => onRequete("")}
              aria-label="Effacer la recherche"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-faint transition-colors duration-150 hover:text-chalk"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="label" role="status" aria-live="polite">
          Résultats / {String(nbResultats).padStart(2, "0")} sur{" "}
          {String(nbTotal).padStart(2, "0")}
        </span>
        {filtre && (
          <button
            type="button"
            onClick={() => {
              onRequete("");
              onCategorie("Toutes");
            }}
            className="font-mono text-[0.66rem] tracking-[0.1em] text-link uppercase transition-colors duration-150 hover:text-signal"
          >
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  );
}
