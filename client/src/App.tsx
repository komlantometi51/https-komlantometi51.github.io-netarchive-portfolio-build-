import { useMemo, useState } from "react";
import { ArchiveRail, type Repere } from "@/components/ArchiveRail";
import { Contact } from "@/components/Contact";
import { FilterBar } from "@/components/FilterBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, type Chiffre } from "@/components/Hero";
import { Methode } from "@/components/Methode";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { ProjectGrid } from "@/components/ProjectGrid";
import {
  CATALOGUE_EST_DEMO,
  PROJETS,
  type Categorie,
  type Projet,
} from "@/data/projects";
import { useSectionActive } from "@/hooks/useSectionActive";
import { normaliser } from "@/lib/utils";

/* A RENSEIGNER — ton adresse n'est volontairement pas publiée ici.
   Mets-la toi-même avant de diffuser le lien, ou laisse la valeur telle quelle
   pour masquer le bouton « Courriel ». Une adresse en clair sur une page
   publique est systématiquement récoltée par les robots a spam : un
   formulaire de contact ou une adresse dédiée reste préférable. */
const EMAIL = "";
const GITHUB =
  "https://github.com/komlantometi51/https-komlantometi51.github.io-netarchive-portfolio-build-";

const REPERES: Repere[] = [
  { id: "haut", label: "Ouverture" },
  { id: "catalogue", label: "Catalogue" },
  { id: "methode", label: "Méthode" },
  { id: "contact", label: "Contact" },
];

const IDS = REPERES.map(r => r.id);

export default function App() {
  const [requete, setRequete] = useState("");
  const [categorie, setCategorie] = useState<Categorie | "Toutes">("Toutes");
  const [ouvert, setOuvert] = useState<Projet | null>(null);
  const sectionActive = useSectionActive(IDS);

  const chiffres = useMemo<Chiffre[]>(() => {
    const domaines = new Set(PROJETS.map(p => p.category));
    const commandes = PROJETS.reduce((n, p) => n + p.commands.length, 0);
    const incidents = PROJETS.reduce((n, p) => n + p.challenges.length, 0);
    return [
      {
        valeur: String(PROJETS.length).padStart(2, "0"),
        label: "Fiches techniques",
      },
      {
        valeur: String(domaines.size).padStart(2, "0"),
        label: "Domaines couverts",
      },
      {
        valeur: String(commandes).padStart(2, "0"),
        label: "Commandes documentées",
      },
      {
        valeur: String(incidents).padStart(2, "0"),
        label: "Incidents analyses",
      },
    ];
  }, []);

  // Recherche textuelle et filtre par domaine, combinables.
  const resultats = useMemo(() => {
    const termes = normaliser(requete)
      .split(/\s+/)
      .filter(t => t.length > 0);

    return PROJETS.filter(projet => {
      if (categorie !== "Toutes" && projet.category !== categorie) {
        return false;
      }
      if (termes.length === 0) return true;

      const corpus = normaliser(
        [
          projet.title,
          projet.summary,
          projet.objective,
          projet.category,
          projet.difficulty,
          projet.tools.join(" "),
          projet.steps.join(" "),
          projet.commands
            .map(c => `${c.host} ${c.cmd} ${c.note ?? ""}`)
            .join(" "),
          projet.results.join(" "),
          projet.challenges.join(" "),
          projet.solutions.join(" "),
        ].join(" ")
      );

      return termes.every(terme => corpus.includes(terme));
    });
  }, [requete, categorie]);

  return (
    <>
      <a
        href="#catalogue"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-signal focus:bg-ink-900 focus:px-4 focus:py-2 focus:font-mono focus:text-[0.75rem] focus:text-signal"
      >
        Aller au catalogue
      </a>

      <ArchiveRail reperes={REPERES} actif={sectionActive} />

      <div className="lg:pl-14">
        <Header demo={CATALOGUE_EST_DEMO} />

        <main>
          <Hero demo={CATALOGUE_EST_DEMO} chiffres={chiffres} />

          <section id="catalogue" className="scroll-mt-20 pb-20 sm:pb-24">
            <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
              <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="label mb-4 flex items-center gap-2.5">
                    <span className="h-px w-7 bg-signal" />
                    Index / 01
                  </p>
                  <h2 className="text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.4rem]">
                    Catalogue des travaux
                  </h2>
                </div>
                <p className="max-w-[40ch] text-[0.88rem] leading-relaxed text-muted">
                  Chaque fiche s'ouvre en dossier technique : topologie,
                  commandes, résultats et incidents.
                </p>
              </div>

              <FilterBar
                requete={requete}
                onRequete={setRequete}
                categorie={categorie}
                onCategorie={setCategorie}
                nbResultats={resultats.length}
                nbTotal={PROJETS.length}
              />

              <ProjectGrid projets={resultats} onOuvrir={setOuvert} />
            </div>
          </section>

          <Methode />
          <Contact email={EMAIL} github={GITHUB} />
        </main>

        <Footer />
      </div>

      <ProjectDrawer projet={ouvert} onClose={() => setOuvert(null)} />
    </>
  );
}
