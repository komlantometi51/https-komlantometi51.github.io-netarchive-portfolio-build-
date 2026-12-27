import { Check, Copy, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Commande } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/* Animation de frappe des commandes, avec contrôle de lecture explicite.
   Si l'utilisateur demande moins d'animation, tout est affiche d'emblee. */

const VITESSE_MS = 16;
/** Duree visee pour derouler l'ensemble des commandes d'une fiche. */
const DUREE_CIBLE_MS = 6500;

interface Props {
  commandes: Commande[];
  /** L'animation ne demarre que lorsque la fiche est réellement ouverte. */
  actif: boolean;
}

export function CommandBlock({ commandes, actif }: Props) {
  const mouvementReduit = useReducedMotion();
  const total = commandes.reduce((n, c) => n + c.cmd.length, 0);

  // Nombre de caracteres ajoutes par pas. Sans cela, une fiche qui porte un
  // tableau d'adressage complet mettrait une dizaine de secondes a se
  // derouler, alors qu'une fiche breve serait finie en deux : le pas s'ajuste
  // pour que toutes tiennent dans la meme duree.
  const pas = Math.max(2, Math.ceil(total / (DUREE_CIBLE_MS / VITESSE_MS)));

  const [curseur, setCurseur] = useState(mouvementReduit ? total : 0);
  const [enLecture, setEnLecture] = useState(!mouvementReduit);
  const [copié, setCopie] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  // Remise a zero quand la fiche change ou se fermé.
  useEffect(() => {
    if (!actif) return;
    if (mouvementReduit) {
      setCurseur(total);
      setEnLecture(false);
      return;
    }
    setCurseur(0);
    setEnLecture(true);
  }, [actif, mouvementReduit, total]);

  useEffect(() => {
    if (!actif || !enLecture || curseur >= total) return;
    timer.current = window.setTimeout(
      () => setCurseur(c => Math.min(c + pas, total)),
      VITESSE_MS
    );
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [actif, enLecture, curseur, total, pas]);

  const termine = curseur >= total;

  const copier = useCallback(async (texte: string, index: number) => {
    try {
      await navigator.clipboard.writeText(texte);
      setCopie(index);
      window.setTimeout(() => setCopie(null), 1600);
    } catch {
      setCopie(null);
    }
  }, []);

  // Decoupe le budget de caracteres entre les commandes successives.
  let restant = curseur;

  // Une fiche peut etre publiee avant que ses commandes aient ete relevees.
  // On le dit, plutot que d'afficher un bloc vide ou d'inventer une commande.
  if (commandes.length === 0) {
    return (
      <div>
        <span className="label">Commandes</span>
        <p className="mt-3 border border-dashed border-ink-500 px-4 py-3.5 text-[0.88rem] leading-relaxed text-muted">
          Les commandes de ce travail n'ont pas encore été reportées ici. Elles
          le seront à partir du compte rendu de séance, telles qu'elles ont été
          jouées.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="label">Commandes / {commandes.length}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              if (termine) {
                setCurseur(0);
                setEnLecture(true);
              } else {
                setEnLecture(v => !v);
              }
            }}
            className="flex items-center gap-1.5 rounded-sm border border-ink-500 px-2 py-1 font-mono text-[0.65rem] tracking-[0.1em] text-muted uppercase transition-colors duration-150 hover:border-signal/50 hover:text-signal"
            aria-label={
              termine
                ? "Rejouer l'animation des commandes"
                : enLecture
                  ? "Mettre l'animation en pause"
                  : "Reprendre l'animation"
            }
          >
            {termine ? (
              <>
                <RotateCcw className="h-3 w-3" aria-hidden="true" /> Rejouer
              </>
            ) : enLecture ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" /> Lire
              </>
            )}
          </button>
          {!termine && (
            <button
              type="button"
              onClick={() => {
                setCurseur(total);
                setEnLecture(false);
              }}
              className="rounded-sm border border-ink-500 px-2 py-1 font-mono text-[0.65rem] tracking-[0.1em] text-muted uppercase transition-colors duration-150 hover:border-link/50 hover:text-link"
            >
              Tout afficher
            </button>
          )}
        </div>
      </div>

      <ol className="space-y-3">
        {commandes.map((commande, i) => {
          const visible = Math.max(0, Math.min(commande.cmd.length, restant));
          restant -= commande.cmd.length;
          const texte = commande.cmd.slice(0, visible);
          const enCours = visible > 0 && visible < commande.cmd.length;

          return (
            <li
              key={`${commande.host}-${i}`}
              className={cn(
                "border border-ink-600 bg-ink-900/70 transition-opacity duration-200",
                visible === 0 && "opacity-35"
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b border-ink-600 px-3 py-1.5">
                <span className="font-mono text-[0.65rem] font-500 tracking-[0.12em] text-link uppercase">
                  {commande.host}
                </span>
                <button
                  type="button"
                  onClick={() => copier(commande.cmd, i)}
                  className="flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.12em] text-faint uppercase transition-colors duration-150 hover:text-signal"
                  aria-label={`Copier la commande ${i + 1} sur ${commande.host}`}
                >
                  {copié === i ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" /> Copié
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" /> cmd / copy
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[0.78rem] leading-relaxed text-chalk-dim">
                <code>
                  {texte || " "}
                  {enCours && (
                    <span
                      className="ml-px inline-block h-[1em] w-[0.5em] translate-y-[0.12em] bg-signal"
                      aria-hidden="true"
                    />
                  )}
                </code>
              </pre>

              {commande.note && visible === commande.cmd.length && (
                <p className="border-t border-ink-600 px-3 py-2 text-[0.8rem] text-muted">
                  {commande.note}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
