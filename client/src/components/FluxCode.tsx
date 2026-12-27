import { useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* =============================================================================
   FLUX DE CODE
   -----------------------------------------------------------------------------
   Fragments reellement tires des travaux presentes sur le site — commandes
   Cisco, regles de pare-feu, requetes SQL, Python, PowerShell — qui derivent
   lentement en arriere-plan. Du decor, mais du decor qui dit quelque chose.

   Les deplacements sont faits en CSS, sur transform et opacity uniquement :
   le compositeur s'en charge, le fil principal reste libre. Rien ne bouge si
   l'utilisateur demande moins de mouvement.
   ========================================================================== */

const FRAGMENTS = [
  "switchport trunk encapsulation dot1q",
  "router ospf 10",
  "ip address 192.168.10.129 255.255.255.252",
  "show ip eigrp neighbors",
  "router bgp 65010",
  "area 10 range 10.10.0.0 255.255.0.0",
  "nft add rule inet filtre ct state established accept",
  "systemctl status wazuh-manager",
  "New-GPO -Name 'Verrouillage poste'",
  "Get-ADUser -Filter * -Properties LastLogonDate",
  "SELECT titre FROM emprunt WHERE rendu IS NULL;",
  "class Livre:",
  "def __init__(self, titre, auteur):",
  "const [etat, setEtat] = useState(null)",
  "ping 192.168.10.113",
  "dig @192.168.10.5 srv-core.netarchive.lan",
  "ipsec statusall",
  "snmpwalk -v3 -l authPriv -u collecteur",
  "git push -u origin main",
  "0x4E 0x45 0x54",
];

/** Suite pseudo-aleatoire deterministe : le rendu ne saute pas d'un chargement
 *  a l'autre, et le resultat reste identique entre le serveur et le client. */
function tirage(graine: number) {
  let valeur = graine;
  return () => {
    valeur = (valeur * 1664525 + 1013904223) % 4294967296;
    return valeur / 4294967296;
  };
}

export function FluxCode() {
  const reduit = useReducedMotion();

  const lignes = useMemo(() => {
    const suivant = tirage(20260927);
    return FRAGMENTS.map((texte, i) => ({
      texte,
      gauche: 2 + suivant() * 92,
      duree: 34 + suivant() * 42,
      retard: -suivant() * 60,
      opacite: 0.05 + suivant() * 0.07,
      derive: (suivant() - 0.5) * 70,
      sens: i % 3 === 0 ? -1 : 1,
    }));
  }, []);

  if (reduit) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {lignes.map((ligne, i) => (
        <span
          key={i}
          className="flux-code"
          style={{
            left: `${ligne.gauche}%`,
            animationDuration: `${ligne.duree}s`,
            animationDelay: `${ligne.retard}s`,
            animationDirection: ligne.sens === -1 ? "reverse" : "normal",
            ["--flux-opacite" as string]: ligne.opacite.toFixed(3),
            ["--flux-derive" as string]: `${ligne.derive.toFixed(1)}px`,
          }}
        >
          {ligne.texte}
        </span>
      ))}
    </div>
  );
}
