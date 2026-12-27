import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formate 2025-03 en « mars 2025 ». */
export function formatMois(valeur: string): string {
  // Une fiche en cours de rédaction peut ne pas encore porter sa date : mieux
  // vaut l'annoncer que laisser un blanc ou inventer un mois.
  if (valeur.trim() === "") return "date à préciser";
  const [annee, mois] = valeur.split("-");
  if (!annee || !mois) return valeur;
  const date = new Date(Number(annee), Number(mois) - 1, 1);
  if (Number.isNaN(date.getTime())) return valeur;
  return new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Retire les diacritiques pour une recherche tolerante aux accents. */
export function normaliser(valeur: string): string {
  return valeur
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
