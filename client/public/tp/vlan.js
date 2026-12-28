"use strict";
const $ = id => document.getElementById(id);
const VLANS = {
  10: ["ADMINISTRATION", "#b8f05a"],
  20: ["PEDAGOGIE", "#52c9df"],
  30: ["INVITES", "#f0b35a"],
};
const postes = [10, 20, 30, 10, 20, 30].map((vlan, i) => ({
  nom: "PC" + (i + 1),
  sw: i < 3 ? 1 : 2,
  port: (i % 3) + 1,
  vlan,
}));
const autorises = new Set([10, 20]);
const ip = (p, i) => `192.168.${p.vlan}.${11 + i}`;

$("postes").innerHTML = postes
  .map(
    (p, i) =>
      `<label>${p.nom} (SW${p.sw})<select id="v${i}">${Object.keys(VLANS)
        .map(
          v => `<option ${Number(v) === p.vlan ? "selected" : ""}>${v}</option>`
        )
        .join("")}</select></label>`
  )
  .join("");
$("trunk").innerHTML = Object.keys(VLANS)
  .map(v => `<button type="button" data-v="${v}">VLAN ${v}</button>`)
  .join("");
for (const id of ["de", "vers"])
  $(id).innerHTML = postes
    .map((p, i) => `<option value="${i}">${p.nom}</option>`)
    .join("");
$("vers").value = "3";

function verdict(a, b) {
  if (a === b) return [null, "Choisis deux postes différents."];
  if (a.vlan !== b.vlan)
    return [
      false,
      `${a.nom} est dans le VLAN ${a.vlan}, ${b.nom} dans le VLAN ${b.vlan}. Sans routeur, deux VLAN ne communiquent pas.`,
    ];
  if (a.sw === b.sw)
    return [
      true,
      `Même VLAN, même commutateur : la trame reste dans SW${a.sw}, sans étiquette 802.1Q.`,
    ];
  if (!autorises.has(a.vlan))
    return [
      false,
      `Même VLAN, mais le trunk ne transporte pas le VLAN ${a.vlan} : la trame est arrêtée à la sortie de SW${a.sw}.`,
    ];
  return [
    true,
    `SW${a.sw} ajoute l'étiquette 802.1Q « ${a.vlan} », la trame passe par le trunk, puis SW${b.sw} retire l'étiquette avant ${b.nom}.`,
  ];
}
const texte = sw =>
  [
    ...Object.entries(VLANS).map(([v, [n]]) => `vlan ${v}\n name ${n}`),
    "vlan 99\n name NATIF",
    ...postes
      .filter(p => p.sw === sw)
      .map(
        p =>
          `interface fastEthernet 0/${p.port}\n description ${p.nom}\n switchport mode access\n switchport access vlan ${p.vlan}`
      ),
    `interface gigabitEthernet 0/1\n description Trunk vers SW${3 - sw}\n switchport mode trunk\n switchport trunk native vlan 99\n switchport trunk allowed vlan ${[...[...autorises].sort(), 99].join(",")}`,
  ].join("\n!\n");

function rendre() {
  const a = postes[$("de").value];
  const b = postes[$("vers").value];
  const [ok, pourquoi] = verdict(a, b);
  const parTrunk = ok && a.sw !== b.sw;
  const sw = { 1: 230, 2: 530 };
  $("topo").innerHTML =
    `<line class="lien ${parTrunk ? "actif" : ""}" x1="230" y1="75" x2="530" y2="75"/>` +
    `<text x="380" y="48">Trunk 802.1Q</text><text class="petit" x="380" y="102">${
      [...autorises]
        .sort()
        .map(v => "VLAN " + v)
        .join(", ") || "aucun VLAN de poste"
    }</text>` +
    postes
      .map((p, i) => {
        const x = (p.sw === 1 ? 75 : 445) + (i % 3) * 120;
        const actif = p === a || p === b;
        return `<line class="lien ${ok && actif ? "actif" : ""}" x1="${sw[p.sw]}" y1="95" x2="${x}" y2="205"/><rect class="noeud ${actif ? "actif" : ""}" x="${x - 48}" y="195" width="96" height="42"/><rect x="${x - 48}" y="237" width="96" height="6" fill="${VLANS[p.vlan][1]}"/><text x="${x}" y="221">${p.nom}</text><text class="petit" x="${x}" y="264">VLAN ${p.vlan}</text><text class="petit" x="${x}" y="284">.${p.vlan}.${11 + i}</text>`;
      })
      .join("") +
    [1, 2]
      .map(
        n =>
          `<rect class="noeud" x="${sw[n] - 55}" y="50" width="110" height="50"/><text x="${sw[n]}" y="80">SW${n}</text>`
      )
      .join("");
  $("resultat").innerHTML =
    (ok === null
      ? ""
      : `<b class="${ok ? "ok" : "non"}">${ok ? "Le ping passe." : "Le ping échoue."}</b>\n${ip(a, postes.indexOf(a))} vers ${ip(b, postes.indexOf(b))}\n\n`) +
    pourquoi;
  [...$("trunk").children].forEach(x =>
    x.setAttribute("aria-pressed", autorises.has(Number(x.dataset.v)))
  );
  [1, 2].forEach(n => ($("cfg" + n).textContent = texte(n)));
}
$("configs").innerHTML = [1, 2]
  .map(
    n =>
      `<div><div class="tete"><b class="mono">SW${n}</b><button type="button" data-s="${n}">Copier</button></div><pre id="cfg${n}"></pre></div>`
  )
  .join("");
$("configs").addEventListener("click", async e => {
  const n = Number(e.target.dataset.s);
  if (!n) return;
  try {
    await navigator.clipboard.writeText(texte(n));
    e.target.textContent = "Copié";
  } catch {
    e.target.textContent = "Copie refusée";
  }
  setTimeout(() => (e.target.textContent = "Copier"), 1800);
});
$("postes").addEventListener("change", e => {
  postes[e.target.id.slice(1)].vlan = Number(e.target.value);
  rendre();
});
$("trunk").addEventListener("click", e => {
  const v = Number(e.target.dataset.v);
  if (!v) return;
  autorises.has(v) ? autorises.delete(v) : autorises.add(v);
  rendre();
});
for (const id of ["de", "vers"]) $(id).addEventListener("change", rendre);
rendre();
