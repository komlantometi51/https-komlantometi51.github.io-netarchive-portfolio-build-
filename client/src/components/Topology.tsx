import { useId } from "react";
import type { Topologie } from "@/data/projects";
import { cn } from "@/lib/utils";

/* Miniature de topologie : grille blueprint, noeuds, liens et points de statut.
   Le schema est généré a partir des données, il n'y a aucune image a fournir. */

const FORMES: Record<string, { w: number; h: number; rx: number }> = {
  router: { w: 19, h: 11, rx: 5.5 },
  switch: { w: 21, h: 9, rx: 1.5 },
  host: { w: 17, h: 11, rx: 1.5 },
  server: { w: 13, h: 14, rx: 1.5 },
  firewall: { w: 19, h: 11, rx: 1.5 },
  cloud: { w: 23, h: 11, rx: 5.5 },
};

export function Topology({
  topologie,
  className,
  detaille = false,
}: {
  topologie: Topologie;
  className?: string;
  detaille?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const noeuds = new Map(topologie.nodes.map(n => [n.id, n]));

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label="Schema de la topologie réseau"
    >
      <defs>
        <pattern
          id={`grille-${uid}`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M8 0H0V8"
            fill="none"
            stroke="var(--color-link)"
            strokeOpacity="0.1"
            strokeWidth="0.3"
          />
        </pattern>
      </defs>

      <rect width="100" height="100" fill={`url(#grille-${uid})`} />

      {/* Liens tires sous les noeuds */}
      {topologie.links.map((lien, i) => {
        const a = noeuds.get(lien.from);
        const b = noeuds.get(lien.to);
        if (!a || !b) return null;
        return (
          <g key={`l-${i}`}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={lien.dashed ? "var(--color-signal)" : "var(--color-link)"}
              strokeOpacity={lien.dashed ? 0.55 : 0.42}
              strokeWidth="0.55"
              strokeDasharray={lien.dashed ? "2.4 1.8" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}

      {/* Noeuds */}
      {topologie.nodes.map(noeud => {
        const forme = FORMES[noeud.kind] ?? FORMES.host!;
        return (
          <g key={noeud.id}>
            <rect
              x={noeud.x - forme.w / 2}
              y={noeud.y - forme.h / 2}
              width={forme.w}
              height={forme.h}
              rx={forme.rx}
              fill="var(--color-ink-800)"
              stroke="var(--color-link)"
              strokeOpacity="0.45"
              strokeWidth="0.45"
              vectorEffect="non-scaling-stroke"
            />
            {/* Point de statut */}
            <circle
              cx={noeud.x - forme.w / 2 + 2.6}
              cy={noeud.y - forme.h / 2 + 2.6}
              r="0.9"
              fill="var(--color-signal)"
            />
            <text
              x={noeud.x}
              y={noeud.y + 1.3}
              textAnchor="middle"
              fill="var(--color-chalk-dim)"
              style={{
                font: `500 ${detaille ? 3.4 : 3.8}px var(--font-mono)`,
              }}
            >
              {noeud.label}
            </text>
          </g>
        );
      })}

      {/* Etiquettes des liens, peintes par-dessus les noeuds. Un lien court
          passe entre deux boites : l'etiquette est poussee du cote libre,
          perpendiculairement au trait, et cernee d'un halo pour rester
          lisible si elle croise une ligne. */}
      {detaille &&
        topologie.links.map((lien, i) => {
          const a = noeuds.get(lien.from);
          const b = noeuds.get(lien.to);
          if (!a || !b || !lien.label) return null;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const vertical = Math.abs(b.y - a.y) >= Math.abs(b.x - a.x);
          return (
            <text
              key={`e-${i}`}
              x={vertical ? mx - 1.8 : mx}
              y={vertical ? my + 1 : my - 1.9}
              textAnchor={vertical ? "end" : "middle"}
              fill="var(--color-faint)"
              stroke="var(--color-ink-900)"
              strokeWidth="1.1"
              paintOrder="stroke"
              strokeLinejoin="round"
              style={{ font: "500 3px var(--font-mono)" }}
            >
              {lien.label}
            </text>
          );
        })}
    </svg>
  );
}
