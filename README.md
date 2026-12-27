# NetArchive

Archive technique de travaux pratiques réseau et système. Chaque fiche expose
la topologie, les commandes jouées, les résultats obtenus et les incidents
rencontrés.

Direction artistique : **Terminal éditorial** — Swiss International Style
appliqué à un journal de laboratoire. Voir `ideas.md`.

## Démarrage

```bash
pnpm install
pnpm dev
```

| Commande       | Effet                                                |
| -------------- | ---------------------------------------------------- |
| `pnpm dev`     | Serveur de développement sur <http://localhost:3000> |
| `pnpm build`   | Vérifie le typage puis produit `dist/`               |
| `pnpm preview` | Sert le build de production                          |
| `pnpm check`   | Vérification TypeScript seule                        |
| `pnpm format`  | Formatage Prettier                                   |

## Ajouter un travail pratique

Tout le catalogue vit dans un seul fichier : `client/src/data/projects.ts`.

1. Duplique un objet de `PROJETS` et donne-lui un `id` et un `index` uniques.
2. Renseigne `title`, `category`, `summary`, `objective`, `difficulty`, `date`
   et `tools`.
3. Décris la topologie dans `topology` : chaque nœud porte un `kind`
   (`router`, `switch`, `host`, `server`, `firewall`, `cloud`) et une position
   `x` / `y` exprimée en pourcentage. Le schéma est dessiné en SVG, il n'y a
   aucune image à fournir.
4. Complète `steps`, `commands`, `results`, `challenges` et `solutions`.

Le typage TypeScript refuse toute fiche incomplète : si `pnpm check` passe, la
fiche est exploitable par la recherche, les filtres et l'export PDF.

> **Contenu de démonstration.** Les six fiches livrées sont des gabarits : les
> sujets sont des TP standards, mais les résultats et les incidents décrits ne
> relatent pas un travail réellement effectué. Remplace-les par tes propres TP,
> puis passe `CATALOGUE_EST_DEMO` à `false` dans `client/src/data/projects.ts`
> pour retirer les mentions « démonstration » du site.

## Contact

L'adresse de courriel n'est pas publiée dans le dépôt. Renseigne la constante
`EMAIL` dans `client/src/App.tsx` pour afficher le bouton « Courriel » ; laissée
vide, seule la carte GitHub s'affiche.

## Architecture

```
client/
  index.html            Document, métadonnées sociales, préchargement des polices
  public/               Polices auto-hébergées, favicon, image de partage, robots
  src/
    data/projects.ts    Catalogue typé — unique source de contenu
    components/         Rail d'archive, hero, filtres, fiches, dossier technique
    lib/pdf.ts          Export d'une fiche en PDF (jsPDF, chargé à la demande)
    hooks/              Révélation au défilement, section active, mouvement réduit
    index.css           Jetons de design et styles de base
vercel.json             En-têtes de sécurité et politique de cache
```

## Sécurité

- Aucun appel réseau sortant, aucun cookie, aucun stockage navigateur, aucun
  traceur. Le site est entièrement statique.
- Polices auto-hébergées : aucune requête vers un tiers.
- `Content-Security-Policy` stricte (`script-src 'self'`, pas de `unsafe-inline`
  ni de `unsafe-eval` sur les scripts), HSTS, `X-Content-Type-Options`,
  `X-Frame-Options: DENY`, `Referrer-Policy` et `Permissions-Policy`
  restrictive. Voir `vercel.json`.
- Aucune primitive d'injection HTML (`dangerouslySetInnerHTML`, `eval`) dans le
  code.

## Accessibilité

Navigation au clavier complète, lien d'évitement, focus toujours visible,
dossier technique avec piège de focus et fermeture par Échap, préférence
`prefers-reduced-motion` respectée, libellés explicites sur les contrôles.
