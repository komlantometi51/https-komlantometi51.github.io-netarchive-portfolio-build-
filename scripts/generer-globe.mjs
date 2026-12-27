/* =============================================================================
   GENERATION DU SEMIS DE POINTS TERRESTRES
   -----------------------------------------------------------------------------
   Echantillonne la surface du globe a pas constant, retient les points qui
   tombent sur une terre emergee, puis encode le resultat en base64 d'entiers
   16 bits (dixiemes de degre). Le site n'embarque donc aucune librairie
   geographique a l'execution : seulement cette chaine.

   Lancement :  node scripts/generer-globe.mjs
   ========================================================================== */

import { readFileSync, writeFileSync } from "node:fs";
import { geoContains } from "d3-geo";
import { feature } from "topojson-client";

const PAS_DEG = 2.0; // espacement vise entre deux points, en degres
const SORTIE = "client/src/data/terre.ts";

const topo = JSON.parse(
  readFileSync("node_modules/world-atlas/land-110m.json", "utf8")
);
const terre = feature(topo, topo.objects.land);

const points = [];
// Pas constant en latitude ; en longitude, le pas est dilate par 1/cos(lat)
// pour que la densite reste uniforme sur la sphere et non concentree aux poles.
for (let lat = -84; lat <= 84; lat += PAS_DEG) {
  const cos = Math.cos((lat * Math.PI) / 180);
  if (cos < 0.02) continue;
  const pasLon = PAS_DEG / cos;
  for (let lon = -180; lon < 180; lon += pasLon) {
    if (geoContains(terre, [lon, lat])) {
      points.push([Math.round(lon * 10), Math.round(lat * 10)]);
    }
  }
}

const tampon = new Int16Array(points.length * 2);
points.forEach(([lon, lat], i) => {
  tampon[i * 2] = lon;
  tampon[i * 2 + 1] = lat;
});

const base64 = Buffer.from(tampon.buffer).toString("base64");

const contenu = `/* =============================================================================
   SEMIS DE POINTS TERRESTRES — FICHIER GENERE
   -----------------------------------------------------------------------------
   Ne pas editer a la main. Regenerer avec :  node scripts/generer-globe.mjs

   ${points.length} points echantillonnes a ${PAS_DEG}° sur les terres emergees
   (source : world-atlas land-110m), encodes en base64 d'entiers 16 bits
   exprimes en dixiemes de degre, dans l'ordre longitude puis latitude.
   ========================================================================== */

export const TERRE_PAS_DEG = ${PAS_DEG};
export const TERRE_NB_POINTS = ${points.length};

export const TERRE_BASE64 =
  "${base64}";

/** Decode le semis en un tableau plat [lon, lat, lon, lat, ...] en degres. */
export function decoderTerre(): Float32Array {
  const binaire = atob(TERRE_BASE64);
  const octets = new Uint8Array(binaire.length);
  for (let i = 0; i < binaire.length; i++) octets[i] = binaire.charCodeAt(i);
  const entiers = new Int16Array(octets.buffer);
  const sortie = new Float32Array(entiers.length);
  for (let i = 0; i < entiers.length; i++) sortie[i] = (entiers[i] as number) / 10;
  return sortie;
}
`;

writeFileSync(SORTIE, contenu);
console.log(
  `${points.length} points -> ${SORTIE} (base64 ${base64.length} car.)`
);
