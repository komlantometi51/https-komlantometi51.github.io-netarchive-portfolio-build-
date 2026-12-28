"use strict";
const $ = id => document.getElementById(id);

/* Topologie et configurations du TP */
const POS = { R1: [110, 85], R2: [350, 85], R3: [110, 245], R4: [350, 245] };
const LAN = {
  R1: "192.168.10.1",
  R2: "192.168.10.65",
  R3: "192.168.10.97",
  R4: "192.168.10.113",
};
const LIENS = [
  { a: "R1", b: "R2", net: ".128/30", ia: 129, ib: 130 },
  { a: "R1", b: "R3", net: ".132/30", ia: 133, ib: 134 },
  { a: "R2", b: "R4", net: ".136/30", ia: 137, ib: 138 },
  { a: "R3", b: "R4", net: ".140/30", ia: 141, ib: 142 },
];
const CONFIGS = {
  R1: [
    ["f0/0", 129],
    ["f1/0", 133],
    ["loopback 0", 1, "255.255.255.192"],
  ],
  R2: [
    ["f0/0", 130],
    ["f1/0", 137],
    ["loopback 0", 65, "255.255.255.224"],
  ],
  R3: [
    ["f1/0", 134],
    ["f0/0", 141],
    ["loopback 0", 97, "255.255.255.240"],
  ],
  R4: [
    ["f0/0", 138],
    ["f1/0", 142],
    ["loopback 0", 113, "255.255.255.240"],
  ],
};
const coupes = new Set();

function chemins(de, vers) {
  let front = [[de]];
  const vus = new Set([de]);
  while (front.length) {
    const fini = front.filter(c => c[c.length - 1] === vers);
    if (fini.length) return fini;
    const suite = [];
    for (const c of front) {
      const r = c[c.length - 1];
      LIENS.forEach((l, i) => {
        if (coupes.has(i) || (l.a !== r && l.b !== r)) return;
        const v = l.a === r ? l.b : l.a;
        if (!vus.has(v)) suite.push([...c, v]);
      });
    }
    suite.forEach(c => vus.add(c[c.length - 1]));
    front = suite;
  }
  return [];
}
const lienEntre = (x, y) =>
  LIENS.findIndex(l => (l.a === x && l.b === y) || (l.a === y && l.b === x));

function dessiner() {
  const de = $("de").value;
  const vers = $("vers").value;
  const routes = de === vers ? [[de]] : chemins(de, vers);
  const actifs = new Set();
  routes.forEach(c =>
    c.slice(1).forEach((r, i) => actifs.add(lienEntre(c[i], r)))
  );
  $("topo").innerHTML =
    LIENS.map((l, i) => {
      const [x1, y1] = POS[l.a];
      const [x2, y2] = POS[l.b];
      const vertical = x1 === x2;
      const cl = coupes.has(i) ? "coupe" : actifs.has(i) ? "actif" : "";
      const tx = vertical ? x1 + (x1 < 200 ? 42 : -42) : (x1 + x2) / 2;
      const ty = vertical ? (y1 + y2) / 2 + 4 : y1 + (y1 < 150 ? 24 : -14);
      return `<line class="lien ${cl}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text class="petit" x="${tx}" y="${ty}">${l.net}</text><line class="zone" data-i="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }).join("") +
    Object.entries(POS)
      .map(
        ([r, [x, y]]) =>
          `<rect class="noeud ${r === de || r === vers ? "actif" : ""}" x="${x - 38}" y="${y - 22}" width="76" height="44"/><text x="${x}" y="${y + 5}">${r}</text><text class="petit" x="${x}" y="${y < 150 ? y - 32 : y + 42}">${LAN[r]}</text>`
      )
      .join("");
  const s = $("trajet");
  if (de === vers) s.textContent = "Choisis deux sites différents.";
  else if (!routes.length)
    s.innerHTML = `<b class="non">Échec.</b> Plus aucun chemin entre ${de} et ${vers}.`;
  else {
    const lignes = routes.map(
      c =>
        c.join(" → ") +
        "\n" +
        c
          .slice(1)
          .map((r, i) => {
            const l = LIENS[lienEntre(c[i], r)];
            return `  ${i + 1}. entre dans ${r} par 192.168.10.${l.a === r ? l.ia : l.ib}`;
          })
          .join("\n")
    );
    s.innerHTML = `<b class="ok">${LAN[vers]} est joignable.</b>\n${lignes.join("\n\n")}${routes.length > 1 ? "\n\nDeux chemins de même coût : OSPF peut utiliser les deux." : ""}`;
  }
  [...$("coupures").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", coupes.has(i))
  );
}
const basculer = i => {
  coupes.has(i) ? coupes.delete(i) : coupes.add(i);
  dessiner();
};

for (const id of ["de", "vers"]) {
  $(id).innerHTML = Object.keys(POS)
    .map((r, i) => `<option value="${r}">Site ${i + 1} (${r})</option>`)
    .join("");
  $(id).addEventListener("change", dessiner);
}
$("vers").value = "R4";
$("coupures").innerHTML = LIENS.map(
  (l, i) => `<button type="button" data-i="${i}">${l.a}–${l.b}</button>`
).join("");
for (const id of ["coupures", "topo"])
  $(id).addEventListener("click", e => {
    if (e.target.dataset.i) basculer(Number(e.target.dataset.i));
  });

/* Calcul VLSM */
const TP = [60, 30, 12, 12];
const TEINTES = ["#b8f05a", "#52c9df", "#f0b35a", "#f0917a"];
$("besoins").innerHTML = TP.map(
  (n, i) =>
    `<label>Hôtes, site ${i + 1}<input type="number" id="h${i}" min="1" max="254" inputmode="numeric" value="${n}"></label>`
).join("");

function calculer() {
  const besoins = TP.map((_, i) => ({
    nom: `Site ${i + 1}`,
    n: Math.min(254, Math.max(1, Math.floor(Number($("h" + i).value)) || 1)),
    teinte: TEINTES[i],
  }));
  LIENS.forEach(l =>
    besoins.push({ nom: `${l.a}–${l.b}`, n: 2, teinte: "#a3adb2" })
  );
  besoins.forEach(b => {
    b.bits = Math.ceil(Math.log2(b.n + 2));
    b.taille = 2 ** b.bits;
  });
  besoins.sort((x, y) => y.taille - x.taille);
  const total = besoins.reduce((t, b) => t + b.taille, 0);
  const trop = total > 256;
  $("bilan").innerHTML = trop
    ? `<b class="non">Ce plan ne tient pas.</b> Il faut ${total} adresses et le /24 en contient 256.`
    : `<b class="ok">${total} adresses attribuées sur 256.</b> Il en reste ${256 - total}.`;
  if (trop) {
    $("plan").innerHTML = "";
    $("barre").innerHTML = "";
    return;
  }
  let debut = 0;
  const ip = n => "192.168.10." + n;
  $("plan").innerHTML =
    "<thead><tr><th>Réseau</th><th>Hôtes</th><th>Adresse</th><th>Masque</th><th>Plage utile</th><th>Diffusion</th></tr></thead><tbody>" +
    besoins
      .map(b => {
        b.debut = debut;
        debut += b.taille;
        const fin = b.debut + b.taille - 1;
        return `<tr><td>${b.nom}</td><td>${b.n}</td><td>${ip(b.debut)}/${32 - b.bits}</td><td>255.255.255.${256 - b.taille}</td><td>.${b.debut + 1} à .${fin - 1}</td><td>.${fin}</td></tr>`;
      })
      .join("") +
    "</tbody>";
  $("barre").innerHTML = besoins
    .map(
      b =>
        `<span style="width:${b.taille / 2.56}%;background:${b.teinte}">${b.taille >= 32 ? b.nom : ""}</span>`
    )
    .join("");
}
$("besoins").addEventListener("input", calculer);
$("remettre").addEventListener("click", () => {
  TP.forEach((n, i) => ($("h" + i).value = n));
  calculer();
});

/* Configurations */
const texte = r =>
  "conf t\n" +
  CONFIGS[r]
    .map(
      ([i, n, m]) =>
        `int ${i}\n ip address 192.168.10.${n} ${m || "255.255.255.252"}${m ? "" : "\n no shut"}`
    )
    .join("\n") +
  "\nexit\nrouter ospf 1\n network 192.168.10.0 0.0.0.255 area 0";
$("configs").innerHTML = Object.keys(CONFIGS)
  .map(
    r =>
      `<div><div class="tete"><b class="mono">${r}</b><button type="button" data-r="${r}">Copier</button></div><pre>${texte(r)}</pre></div>`
  )
  .join("");
$("configs").addEventListener("click", async e => {
  const r = e.target.dataset.r;
  if (!r) return;
  try {
    await navigator.clipboard.writeText(texte(r));
    e.target.textContent = "Copié";
  } catch {
    e.target.textContent = "Copie refusée";
  }
  setTimeout(() => (e.target.textContent = "Copier"), 1800);
});
dessiner();
calculer();
