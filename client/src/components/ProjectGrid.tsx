import { SearchX } from "lucide-react";
import type { Projet } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

/* Grille volontairement irreguliere : la première fiche occupe deux colonnes
   sur grand ecran, comme une piece d'ouverture dans un classeur. */

export function ProjectGrid({
  projets,
  onOuvrir,
}: {
  projets: Projet[];
  onOuvrir: (projet: Projet) => void;
}) {
  if (projets.length === 0) {
    return (
      <div className="flex flex-col items-center border border-dashed border-ink-500 px-6 py-16 text-center">
        <SearchX className="mb-4 h-6 w-6 text-faint" aria-hidden="true" />
        <p className="font-mono text-[0.8rem] tracking-[0.08em] text-chalk-dim uppercase">
          Aucune fiche ne correspond
        </p>
        <p className="mt-2 max-w-[42ch] text-[0.86rem] text-muted">
          Élargissez le domaine ou simplifiez les termes de recherche.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projets.map((projet, i) => (
        <ProjectCard
          key={projet.id}
          projet={projet}
          rang={i}
          onOuvrir={onOuvrir}
        />
      ))}
    </ul>
  );
}
