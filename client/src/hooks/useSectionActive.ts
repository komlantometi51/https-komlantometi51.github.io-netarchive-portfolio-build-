import { useEffect, useState } from "react";

/**
 * Renvoie l'identifiant de la section la plus proche du haut de la fenêtre,
 * pour éclairer le repère correspondant dans le rail d'archive.
 */
export function useSectionActive(ids: readonly string[]): string {
  const [actif, setActif] = useState(ids[0] ?? "");

  useEffect(() => {
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        const visibles = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const premier = visibles[0];
        if (premier) setActif(premier.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  return actif;
}
