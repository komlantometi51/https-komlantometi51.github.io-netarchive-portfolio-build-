import type { Projet } from "@/data/projects";
import { formatMois } from "./utils";

/* Fiche technique au format A4, composee comme un document de laboratoire :
   en-tete d'archive, métadonnées, puis sections dans l'ordre de lecture. */

const MARGE = 18;
const LARGEUR = 210;
const HAUTEUR = 297;
const COLONNE = LARGEUR - MARGE * 2;

const ENCRE: [number, number, number] = [18, 21, 23];
const GRIS: [number, number, number] = [110, 120, 125];
const TRAIT: [number, number, number] = [205, 212, 215];

/** Remplace les caracteres que les polices de base du PDF ne couvrent pas. */
function asciiSafe(valeur: string): string {
  return valeur
    .normalize("NFC")
    .replace(/[\u2018\u2019\u201B]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u00a0/g, " ");
}

/* jsPDF n'est charge qu'au moment de l'export : il pese pres de 400 Ko et
   n'a aucune raison d'alourdir le premier affichage. */
export async function exporterFichePdf(projet: Projet): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  let y = MARGE;

  const sautSiNecessaire = (hauteurBloc: number) => {
    if (y + hauteurBloc > HAUTEUR - MARGE - 10) {
      doc.addPage();
      y = MARGE;
    }
  };

  const filet = () => {
    doc.setDrawColor(...TRAIT);
    doc.setLineWidth(0.2);
    doc.line(MARGE, y, LARGEUR - MARGE, y);
    y += 5;
  };

  const titreSection = (libelle: string) => {
    sautSiNecessaire(16);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...GRIS);
    doc.text(asciiSafe(libelle.toUpperCase()), MARGE, y);
    y += 2.5;
    filet();
  };

  const paragraphe = (texte: string, taille = 10) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(taille);
    doc.setTextColor(...ENCRE);
    const lignes = doc.splitTextToSize(asciiSafe(texte), COLONNE) as string[];
    for (const ligne of lignes) {
      sautSiNecessaire(6);
      doc.text(ligne, MARGE, y);
      y += taille * 0.52;
    }
    y += 3;
  };

  const liste = (items: string[], puce = "-") => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...ENCRE);
    items.forEach((item, i) => {
      const prefixe = puce === "#" ? `${String(i + 1).padStart(2, "0")}.` : "-";
      const lignes = doc.splitTextToSize(
        asciiSafe(item),
        COLONNE - 8
      ) as string[];
      lignes.forEach((ligne, idx) => {
        sautSiNecessaire(6);
        if (idx === 0) {
          doc.setTextColor(...GRIS);
          doc.text(prefixe, MARGE, y);
          doc.setTextColor(...ENCRE);
        }
        doc.text(ligne, MARGE + 8, y);
        y += 5.2;
      });
      y += 1.2;
    });
    y += 2;
  };

  const blocCommandes = () => {
    for (const commande of projet.commands) {
      const lignesCmd = commande.cmd.split("\n");
      sautSiNecessaire(10 + lignesCmd.length * 4.6);

      doc.setFont("courier", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...GRIS);
      doc.text(asciiSafe(`${commande.host} $`), MARGE, y);
      y += 4.4;

      doc.setFillColor(244, 246, 247);
      doc.rect(MARGE, y - 3.4, COLONNE, lignesCmd.length * 4.6 + 2.4, "F");

      doc.setFont("courier", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...ENCRE);
      for (const ligne of lignesCmd) {
        doc.text(asciiSafe(ligne), MARGE + 2.5, y);
        y += 4.6;
      }
      y += 2.2;

      if (commande.note) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8.5);
        doc.setTextColor(...GRIS);
        const notes = doc.splitTextToSize(
          asciiSafe(commande.note),
          COLONNE
        ) as string[];
        for (const note of notes) {
          sautSiNecessaire(5);
          doc.text(note, MARGE, y);
          y += 4;
        }
      }
      y += 4;
    }
  };

  // En-tete d'archive
  doc.setFont("courier", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...GRIS);
  doc.text("NET/ARCHIVE", MARGE, y);
  doc.text(`FICHE / ${projet.index}`, LARGEUR - MARGE, y, { align: "right" });
  y += 3;
  filet();
  y += 3;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(...ENCRE);
  const titre = doc.splitTextToSize(
    asciiSafe(projet.title),
    COLONNE
  ) as string[];
  for (const ligne of titre) {
    sautSiNecessaire(10);
    doc.text(ligne, MARGE, y);
    y += 8.4;
  }
  y += 2;

  doc.setFont("courier", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...GRIS);
  doc.text(
    asciiSafe(
      `${projet.category.toUpperCase()}  /  ${projet.difficulty.toUpperCase()}  /  ${formatMois(projet.date).toUpperCase()}`
    ),
    MARGE,
    y
  );
  y += 8;

  titreSection("Résumé");
  paragraphe(projet.summary);

  titreSection("Objectif");
  paragraphe(projet.objective);

  titreSection("Outils");
  paragraphe(projet.tools.join("  /  "));

  titreSection("Démarche");
  liste(projet.steps, "#");

  titreSection("Commandes");
  blocCommandes();

  titreSection("Résultats");
  liste(projet.results);

  titreSection("Difficultés rencontrées");
  liste(projet.challenges);

  titreSection("Solutions apportées");
  liste(projet.solutions);

  // Pied de page sur chaque feuillet
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page++) {
    doc.setPage(page);
    doc.setFont("courier", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...GRIS);
    doc.text(
      asciiSafe(`NET/ARCHIVE  —  ${projet.id}`),
      MARGE,
      HAUTEUR - MARGE + 4
    );
    doc.text(`${page} / ${total}`, LARGEUR - MARGE, HAUTEUR - MARGE + 4, {
      align: "right",
    });
  }

  doc.save(`netarchive-${projet.index}-${projet.id}.pdf`);
}
