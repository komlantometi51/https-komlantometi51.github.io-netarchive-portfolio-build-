import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

/* Section editoriale : ce que contient une fiche et comment elle se lit. */

const PRINCIPES = [
  {
    index: "01",
    titre: "Préférer la preuve a la promesse",
    texte:
      "Une fiche montre la topologie, les commandes réellement jouées et le résultat obtenu. Ce qui n'a pas été vérifié n'est pas affirmé.",
  },
  {
    index: "02",
    titre: "Documenter la panne",
    texte:
      "Chaque dossier expose les difficultés rencontrées et la correction apportée. Une erreur comprise vaut mieux qu'un résultat sans histoire.",
  },
  {
    index: "03",
    titre: "Rester consultable",
    texte:
      "Index, dates, domaines et niveaux : l'archive se parcourt comme un journal de laboratoire, au clavier comme a la souris.",
  },
  {
    index: "04",
    titre: "Rendre le travail réutilisable",
    texte:
      "Les commandes se copient, les fiches s'exportent en PDF. Un dossier doit pouvoir sortir du site sans perdre son sens.",
  },
];

export function Methode() {
  return (
    <section id="methode" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="label mb-5 flex items-center gap-2.5">
              <span className="filet-anime h-px w-7 bg-signal/40" />
              Index / 05
            </p>
            <h2 className="text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.4rem]">
              Méthode de travail
            </h2>
            <p className="mt-5 max-w-[42ch] text-[0.95rem] leading-relaxed text-muted">
              NetArchive s'adresse aux étudiants et aux recruteurs qui veulent
              comprendre comment un système a été construit, testé et corrigé —
              pas seulement voir son résultat.
            </p>
          </div>

          <ol className="grid gap-px border border-ink-600 bg-ink-600 sm:grid-cols-2">
            {PRINCIPES.map((principe, i) => (
              <PrincipeItem key={principe.index} rang={i}>
                <span className="font-mono text-[0.68rem] tracking-[0.14em] text-signal">
                  {principe.index}
                </span>
                <h3 className="mt-3 text-[1.02rem] leading-snug font-600 text-chalk">
                  {principe.titre}
                </h3>
                <p className="mt-2.5 text-[0.87rem] leading-relaxed text-muted">
                  {principe.texte}
                </p>
              </PrincipeItem>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function PrincipeItem({
  rang,
  children,
}: {
  rang: number;
  children: ReactNode;
}) {
  const ref = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className="bord-anime fiche-vivante reveal bg-ink-850 px-5 py-6 hover:bg-ink-800"
      style={{ "--delai": `${Math.min(rang * 40, 160)}ms` } as CSSProperties}
    >
      {children}
    </li>
  );
}
