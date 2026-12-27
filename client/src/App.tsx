import { useMemo, useState } from "react";
import { ArchiveRail, type Repere } from "@/components/ArchiveRail";
import { Contact } from "@/components/Contact";
import { Cursus } from "@/components/Cursus";
import { Depots } from "@/components/Depots";
import { FilterBar } from "@/components/FilterBar";
import { FluxCode } from "@/components/FluxCode";
import { FondReseau } from "@/components/FondReseau";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, type Chiffre } from "@/components/Hero";
import { Methode } from "@/components/Methode";
import { Profil } from "@/components/Profil";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { ProjectGrid } from "@/components/ProjectGrid";
import { TexteDecode } from "@/components/TexteDecode";
import {
  CATALOGUE_EST_DEMO,
  NB_FICHES_DEMO,
  PROJETS,
  type Categorie,
  type Projet,
} from "@/data/projects";
import { CONTACT } from "@/data/profil";
import { useSectionActive } from "@/hooks/useSectionActive";
import { normaliser } from "@/lib/utils";

/* Coordonnees : voir client/src/data/profil.ts. Elles sont publiees a la
   demande du titulaire du site. Une adresse en clair sur une page publique
   finit par etre recoltee par les robots a spam : si le volume devient genant,
   basculer sur une adresse dediee ou un formulaire de contact. */

const REPERES: Repere[] = [
  { id: "haut", label: "Ouverture" },
  { id: "profil", label: "Profil" },
  { id: "parcours", label: "Parcours" },
  { id: "catalogue", label: "Catalogue" },
  { id: "depots", label: "Dépôts" },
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

      <FondReseau />
      <FluxCode />

      <ArchiveRail reperes={REPERES} actif={sectionActive} />

      <div className="relative z-10 lg:pl-14">
        <Header demo={CATALOGUE_EST_DEMO} />

        <main>
          <Hero
            demo={CATALOGUE_EST_DEMO}
            nbDemo={NB_FICHES_DEMO}
            nbTotal={PROJETS.length}
            chiffres={chiffres}
          />

          <Profil />

          <Cursus />

          <section id="catalogue" className="scroll-mt-20 pb-20 sm:pb-24">
            <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
              <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="label mb-4 flex items-center gap-2.5">
                    <span className="filet-anime h-px w-7 bg-signal/40" />
                    Index / 03
                  </p>
                  <TexteDecode
                    as="h2"
                    texte="Catalogue des travaux"
                    className="block text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.4rem]"
                  />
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

          <Depots />

          <Methode />

          <Contact
            email={CONTACT.email}
            telephone={CONTACT.telephone}
            telephoneLien={CONTACT.telephoneLien}
            github={CONTACT.github}
          />
        </main>

        <Footer />
      </div>

      <ProjectDrawer projet={ouvert} onClose={() => setOuvert(null)} />
    </>
  );
}
