/* =============================================================================
   CATALOGUE NETARCHIVE
   -----------------------------------------------------------------------------
   Chaque fiche porte un drapeau `reel` :

   — `reel: true`  : travail réellement mené, dont le contenu provient des notes
     ou du dépôt correspondant. La fiche s'affiche sans reserve.
   — `reel: false` : gabarit de démonstration. Le sujet est un TP réseau
     standard, mais les dates, resultats, difficultés et solutions ne decrivent
     PAS un travail realise. La fiche porte alors une mention visible, et le
     bandeau d'avertissement du site reste affiche.

   Le bandeau disparait de lui-meme quand plus aucune fiche n'est un gabarit :
   il n'y a pas d'interrupteur a basculer a la main, donc pas de risque de
   presenter du contenu fictif comme authentique par simple oubli.

   Pour ajouter un TP : duplique un objet, garde la même forme, fournis tes
   propres `commands`, `steps`, `results` et ta propre `topology`.
   ========================================================================== */

export type Categorie =
  "Commutation" | "Routage" | "Services" | "Sécurité" | "Supervision";

export type Difficulte = "Initiation" | "Intermédiaire" | "Avancé";

/** Un noeud de la topologie, place en pourcentage de la surface du schema. */
export interface NoeudTopologie {
  id: string;
  label: string;
  kind: "router" | "switch" | "host" | "server" | "firewall" | "cloud";
  x: number; // 0-100
  y: number; // 0-100
}

export interface LienTopologie {
  from: string;
  to: string;
  /** Pointille pour une liaison logique (tunnel, trunk, VPN). */
  dashed?: boolean;
  label?: string;
}

export interface Topologie {
  nodes: NoeudTopologie[];
  links: LienTopologie[];
}

export interface Commande {
  /** Equipement ou hôte sur lequel la commande est jouée. */
  host: string;
  cmd: string;
  /** Ce que la commande demontre ou vérifié. */
  note?: string;
}

/** Schéma d'architecture fourni sous forme d'image (dossier `public/`). */
export interface SchemaImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Projet {
  id: string;
  index: string;
  /** Faux pour un gabarit de démonstration. Voir l'en-tete du fichier. */
  reel: boolean;
  /** Vrai tant que la fiche est en cours de redaction : elle reste dans ce
   *  fichier mais n'est pas publiee. */
  brouillon?: boolean;
  title: string;
  category: Categorie;
  summary: string;
  objective: string;
  difficulty: Difficulte;
  date: string;
  tools: string[];
  topology: Topologie;
  /** Schéma d'architecture complet, affiché sous la topologie simplifiée. */
  schema?: SchemaImage;
  steps: string[];
  commands: Commande[];
  results: string[];
  challenges: string[];
  solutions: string[];
}

export const CATEGORIES: Categorie[] = [
  "Commutation",
  "Routage",
  "Services",
  "Sécurité",
  "Supervision",
];

const FICHES: Projet[] = [
  {
    id: "novasante-polyclinique",
    index: "00",
    reel: true,
    title: "NovaSanté : sécurisation du réseau d'une polyclinique",
    category: "Sécurité",
    summary:
      "Projet de fin de cours CSEC340 : analyse de quatre incidents, plan de sécurisation de la polyclinique NovaSanté (siège de Lomé et annexe de Tsévié), puis maquette du siège sous GNS3 avec pare-feu pfSense, WAF, IDS et PKI interne.",
    objective:
      "Passer d'un réseau plat à une architecture cloisonnée : zones séparées par VLAN, refus par défaut, point d'entrée unique vers le dossier patient, détection passive et liaison chiffrée entre les deux sites.",
    difficulty: "Avancé",
    date: "2026-12",
    tools: [
      "GNS3",
      "pfSense 2.7.2",
      "Cisco IOSvL2",
      "ModSecurity + OWASP CRS",
      "Suricata",
      "OpenSSL (PKI)",
      "UFW / Apache",
      "IPsec IKEv2",
    ],
    topology: {
      nodes: [
        { id: "fw-lom", label: "LOM-FW-01", kind: "firewall", x: 30, y: 18 },
        { id: "fw-tse", label: "TSE-FW-01", kind: "firewall", x: 78, y: 18 },
        { id: "waf", label: "WAF", kind: "server", x: 12, y: 50 },
        { id: "sw-lom", label: "SW1-LOME", kind: "switch", x: 38, y: 52 },
        { id: "dpi", label: "DPI", kind: "server", x: 26, y: 84 },
        { id: "med", label: "PC-MED", kind: "host", x: 50, y: 84 },
        { id: "sw-tse", label: "TSE-SW-01", kind: "switch", x: 78, y: 52 },
        { id: "tse-pc", label: "PC annexe", kind: "host", x: 78, y: 84 },
      ],
      links: [
        { from: "fw-lom", to: "fw-tse", dashed: true, label: "IPsec" },
        { from: "fw-lom", to: "sw-lom" },
        { from: "sw-lom", to: "waf" },
        { from: "sw-lom", to: "dpi" },
        { from: "sw-lom", to: "med" },
        { from: "fw-tse", to: "sw-tse" },
        { from: "sw-tse", to: "tse-pc" },
      ],
    },
    schema: {
      src: "/novasante-architecture.png",
      alt: "Architecture physique cible de la polyclinique NovaSanté : site de Lomé (pare-feu, DMZ avec WAF, commutateur cœur, zones Administration, Médical, Biomédical, Serveurs, Invités, Gestion), site de Tsévié et tunnel IPsec entre les deux pare-feu.",
      caption:
        "Architecture physique cible : siège de Lomé, annexe de Tsévié et tunnel IPsec site à site.",
    },
    steps: [
      "Analyse de quatre incidents (rançongiciel, fraude au virement, clés USB piégées, fuite de résultats) et classement de dix risques par probabilité et impact.",
      "Conception de l'architecture : sept zones (administration, médical, biomédical, serveurs, invités, DMZ, gestion), plan d'adressage 10.1.0.0/16 pour Lomé et 10.2.0.0/16 pour Tsévié, matrice de flux avec refus par défaut.",
      "Maquette du siège sous GNS3 : pare-feu pfSense avec une carte par zone, commutateur Cisco IOSvL2 avec sécurité des ports, serveur du dossier patient (DPI) et WAF devant lui.",
      "Mise en place d'une PKI interne (autorité racine, autorité intermédiaire, certificat du serveur, révocation et CRL) et passage du DPI en HTTPS.",
      "Durcissement du serveur : pare-feu UFW, SSH restreint au VLAN de gestion, services inutiles désactivés, bannière Apache réduite.",
      "Détection passive avec Suricata : règles sur l'écho ICMP et sur les mots de passe envoyés en clair.",
      "En cours : construction de l'annexe de Tsévié dans un second projet GNS3, puis tunnel IPsec entre les deux pare-feu par un réseau commun.",
    ],
    commands: [
      {
        host: "SW1-LOME",
        cmd: "interface GigabitEthernet0/0\n description PC-MED\n switchport access vlan 20\n switchport mode access\n switchport port-security mac-address sticky\n switchport port-security\n spanning-tree portfast edge\n spanning-tree bpduguard enable",
        note: "Un poste par port : adresse MAC apprise, BPDU guard contre les boucles.",
      },
      {
        host: "pfSense",
        cmd: "MEDICAL : Pass ICMP echo -> 10.1.40.10\nMEDICAL : Pass TCP 443 -> 10.1.60.10 (WAF)\nMEDICAL : Block any -> BIOMED net (journalisé)\nINVITES : Block any -> RFC1918 (journalisé) ; Pass any -> any\nBIOMED et SERVEURS : aucune règle (refus par défaut)",
        note: "Les soignants atteignent le dossier patient uniquement par le WAF ; les invités n'ont qu'Internet.",
      },
      {
        host: "PKI",
        cmd: 'openssl genrsa -aes256 -out ca.key 4096\nopenssl req -x509 -new -key ca.key -sha256 -days 3650 -out ca.crt -subj "/C=TG/O=Polyclinique NOVASANTE/CN=NOVASANTE Root CA"\nopenssl verify -CAfile ca.crt -untrusted inter.crt dpi-inter.crt',
        note: "Racine chiffrée par phrase secrète, puis chaîne de confiance vérifiée jusqu'au certificat du DPI.",
      },
      {
        host: "SERVEUR",
        cmd: "sudo ufw default deny incoming\nsudo ufw allow from 10.1.99.0/24 to any port 22 proto tcp\nsudo ufw allow from 10.1.60.10 to any port 443 proto tcp\nsudo ufw --force enable",
        note: "Seuls la gestion (SSH) et le WAF (HTTPS) atteignent le serveur.",
      },
      {
        host: "WAF",
        cmd: "<VirtualHost *:443>\n    ServerName dpi.novasante.local\n    SSLEngine on\n    SSLProxyEngine on\n    ProxyPass / https://dpi.novasante.local/\n</VirtualHost>\n# /etc/modsecurity/modsecurity.conf : SecRuleEngine On",
        note: "Le WAF termine le HTTPS et filtre avec ModSecurity avant de relayer vers le DPI.",
      },
    ],
    results: [
      "Un visiteur du Wi-Fi invités n'atteint ni le dossier patient ni l'IRM.",
      "Un appareil inconnu branché sur une prise est coupé par la sécurité des ports.",
      "Un mot de passe envoyé en HTTP se lit à l'écran, alors qu'il est illisible une fois le trafic chiffré ; Suricata signale l'envoi en clair.",
      "Deux attaques courantes contre l'application sont bloquées par le WAF et une activité suspecte est signalée.",
      "Après durcissement, le serveur n'expose plus que les ports 22 et 443 (contre 22, 80 et 443), avec 53 services actifs au lieu de 57.",
    ],
    challenges: [
      "Le poste Windows 7 de l'IRM ne peut être ni mis à jour ni remplacé avant deux ans.",
      "Relier la maquette du siège à celle de l'annexe, montées sur deux machines différentes.",
    ],
    solutions: [
      "Isolement dans un VLAN sans Internet, USB bloqué et liste d'autorisation d'applications : le risque est réduit sans disparaître.",
      "Un réseau commun par câble Ethernet via un nœud Cloud GNS3, avec les WAN des deux pfSense en 192.168.100.0/24, puis un tunnel IPsec par certificats.",
    ],
  },
  {
    id: "vlsm-quatre-sites",
    index: "01",
    reel: true,
    title: "Plan d'adressage VLSM sur quatre sites",
    category: "Routage",
    summary:
      "Découpage d'un bloc /24 en sous-réseaux de tailles variables pour quatre sites et quatre liaisons de transit, puis configuration des routeurs et routage OSPF sous GNS3.",
    objective:
      "Concevoir le plan d'adressage d'un réseau d'entreprise à quatre sites, en taillant chaque sous-réseau à son besoin réel plutôt qu'en découpant le bloc en parts égales.",
    difficulty: "Intermédiaire",
    date: "2026-08",
    tools: ["GNS3", "Cisco IOS", "c7200 / c3725", "VLSM", "OSPFv2"],
    topology: {
      nodes: [
        { id: "r1", label: "R1", kind: "router", x: 32, y: 30 },
        { id: "r2", label: "R2", kind: "router", x: 68, y: 30 },
        { id: "r3", label: "R3", kind: "router", x: 32, y: 68 },
        { id: "r4", label: "R4", kind: "router", x: 68, y: 68 },
        { id: "l1", label: "/26", kind: "host", x: 9, y: 14 },
        { id: "l2", label: "/27", kind: "host", x: 91, y: 14 },
        { id: "l3", label: "/28", kind: "host", x: 9, y: 86 },
        { id: "l4", label: "/28", kind: "host", x: 91, y: 86 },
      ],
      links: [
        { from: "r1", to: "r2", label: ".128/30" },
        { from: "r1", to: "r3", label: ".132/30" },
        { from: "r2", to: "r4", label: ".136/30" },
        { from: "r3", to: "r4", label: ".140/30" },
        { from: "r1", to: "l1" },
        { from: "r2", to: "l2" },
        { from: "r3", to: "l3" },
        { from: "r4", to: "l4" },
      ],
    },
    steps: [
      "Relevé du besoin : quatre sites de 60, 30, 12 et 12 hôtes, et quatre liaisons de transit entre routeurs.",
      "Découpage du bloc 192.168.10.0/24 en VLSM, du plus grand besoin au plus petit, pour ne pas gaspiller d'adresses.",
      "Documentation du plan : réseau, masque, plage utile et adresse de diffusion pour chacun des huit segments.",
      "Configuration des quatre routeurs Cisco sous GNS3 : liaisons de transit en /30, réseau du site porté par une interface de bouclage.",
      "Activation d'OSPF sur les quatre routeurs pour que les sites se joignent entre eux.",
      "Contrôle de bout en bout au ping, depuis un site jusqu'au site opposé.",
    ],
    commands: [
      {
        host: "Plan",
        cmd: "LAN site 1   60 hôtes   192.168.10.0/26    .1   à .62    bc .63\nLAN site 2   30 hôtes   192.168.10.64/27   .65  à .94    bc .95\nLAN site 3   12 hôtes   192.168.10.96/28   .97  à .110   bc .111\nLAN site 4   12 hôtes   192.168.10.112/28  .113 à .126   bc .127\nWAN R1-R2     2 hôtes   192.168.10.128/30  .129 à .130   bc .131\nWAN R1-R3     2 hôtes   192.168.10.132/30  .133 à .134   bc .135\nWAN R2-R4     2 hôtes   192.168.10.136/30  .137 à .138   bc .139\nWAN R3-R4     2 hôtes   192.168.10.140/30  .141 à .142   bc .143",
        note: "Le découpage part du plus gros besoin : un /26 pour 60 hôtes, puis /27, /28, /28, et des /30 pour les liaisons.",
      },
      {
        host: "R1",
        cmd: "conf t\nint f0/0\n ip address 192.168.10.129 255.255.255.252\n no shut\nint f1/0\n ip address 192.168.10.133 255.255.255.252\n no shut\nint loopback 0\n ip address 192.168.10.1 255.255.255.192",
        note: "Deux liaisons de transit en /30, et le réseau du site 1 en /26.",
      },
      {
        host: "R2",
        cmd: "conf t\nint f0/0\n ip address 192.168.10.130 255.255.255.252\n no shut\nint f1/0\n ip address 192.168.10.137 255.255.255.252\n no shut\nint loopback 0\n ip address 192.168.10.65 255.255.255.224",
        note: "Site 2 en /27 : trente hôtes.",
      },
      {
        host: "R3",
        cmd: "conf t\nint f1/0\n ip address 192.168.10.134 255.255.255.252\n no shut\nint f0/0\n ip address 192.168.10.141 255.255.255.252\n no shut\nint loopback 0\n ip address 192.168.10.97 255.255.255.240",
        note: "Site 3 en /28 : douze hôtes.",
      },
      {
        host: "R4",
        cmd: "conf t\nint f0/0\n ip address 192.168.10.138 255.255.255.252\n no shut\nint f1/0\n ip address 192.168.10.142 255.255.255.252\n no shut\nint loopback 0\n ip address 192.168.10.113 255.255.255.240",
        note: "Site 4 en /28, fermant la boucle entre R2 et R3.",
      },
      {
        host: "R1 · R2 · R3 · R4",
        cmd: "conf t\nrouter ospf 1\n network 192.168.10.0 0.0.0.255 area 0",
        note: "Une seule commande, identique sur les quatre routeurs : tous les segments sont tirés du même /24.",
      },
      {
        host: "R1",
        cmd: "ping 192.168.10.113",
        note: "Depuis R1 vers le réseau du site 4, à l'autre bout de la maquette : le test qui valide à la fois le plan et le routage.",
      },
    ],
    results: [
      "Le bloc /24 couvre les quatre sites et les quatre liaisons de transit sans aucun sous-réseau surdimensionné.",
      "La plus grande plage, un /26, va au site de 60 hôtes ; les deux sites de 12 hôtes tiennent chacun sur un /28.",
      "Chaque liaison entre routeurs tient sur un /30 : deux adresses utiles, exactement ce que demande un lien point à point.",
      "Le réseau de chaque site est porté par une interface de bouclage, ce qui permet de valider le plan sans câbler de poste.",
    ],
    challenges: [],
    solutions: [],
  },
  {
    id: "jpo-cyberattaque-wazuh",
    index: "02",
    reel: true,
    title: "Simulation de cyberattaque et détection avec Wazuh",
    category: "Supervision",
    summary:
      "Reconstitution d'un système d'information d'entreprise complet — pare-feu, routeur, trois commutateurs, point d'accès sans fil, annuaire Active Directory et sonde de détection — puis déroulé d'un scénario d'attaque depuis un poste Kali Linux contre une machine volontairement vulnérable, devant le public des portes ouvertes.",
    objective:
      "Montrer qu'une attaque laisse des traces, et que ces traces se lisent : faire remonter les journaux de postes Windows et Linux vers une console unique, puis y retrouver le scénario d'attaque au moment où il se déroule.",
    difficulty: "Avancé",
    date: "",
    tools: [
      "Wazuh",
      "Kali Linux",
      "Metasploitable",
      "Active Directory",
      "IDS / IPS",
      "Pare-feu",
      "Commutateurs Cisco",
      "Point d'accès Cisco",
      "Ubuntu Server",
      "Windows Server",
      "Virtualisation",
    ],
    topology: {
      nodes: [
        { id: "net", label: "INTERNET", kind: "cloud", x: 80, y: 7 },
        { id: "modem", label: "MODEM", kind: "router", x: 48, y: 7 },
        { id: "fw", label: "PARE-FEU", kind: "firewall", x: 48, y: 22 },
        { id: "kali", label: "KALI", kind: "host", x: 14, y: 22 },
        { id: "rtr", label: "ROUTEUR", kind: "router", x: 48, y: 38 },
        { id: "sw1", label: "SWITCH 1", kind: "switch", x: 48, y: 54 },
        { id: "ids", label: "IDS-IPS", kind: "server", x: 84, y: 54 },
        { id: "sw0", label: "SWITCH 0", kind: "switch", x: 20, y: 72 },
        { id: "sw3", label: "SWITCH 3", kind: "switch", x: 72, y: 72 },
        { id: "pc", label: "POSTES", kind: "host", x: 11, y: 90 },
        { id: "ap", label: "WI-FI", kind: "host", x: 33, y: 90 },
        { id: "ad", label: "SRV AD", kind: "server", x: 58, y: 90 },
        { id: "meta", label: "VM CIBLE", kind: "host", x: 85, y: 90 },
      ],
      links: [
        { from: "net", to: "modem" },
        { from: "modem", to: "fw", label: "10.0.254.0" },
        { from: "fw", to: "kali" },
        { from: "fw", to: "rtr", dashed: true },
        { from: "rtr", to: "sw1", label: "10.0.254.1" },
        { from: "sw1", to: "sw0" },
        { from: "sw1", to: "sw3" },
        { from: "sw1", to: "ids" },
        { from: "sw0", to: "pc" },
        { from: "sw0", to: "ap" },
        { from: "sw3", to: "ad" },
        { from: "sw3", to: "meta", label: "10.0.254.4" },
      ],
    },
    schema: {
      src: "/jpo-architecture.webp",
      alt: "Architecture d'origine du mini-projet : Internet relié à un modem, puis au pare-feu sur le réseau 10.0.254.0, avec un portable sous Kali Linux en position d'attaquant. En dessous, un routeur Cisco en 10.0.254.1 desservant le commutateur 1, lui-même relié à une sonde IDS/IPS, au commutateur 0 — trois postes Windows et un point d'accès Cisco servant un téléphone, une tablette et un portable — et au commutateur 3, qui porte un serveur Active Directory et une machine Metasploitable en 10.0.254.4.",
      caption:
        "Schéma d'architecture d'origine du mini-projet, tel qu'il a été présenté.",
    },
    steps: [
      "Montage de la bordure du réseau : un modem pour la sortie vers Internet, et un pare-feu derrière lui sur le réseau 10.0.254.0.",
      "Montage du réseau interne : un routeur, puis trois commutateurs en cascade — le commutateur 1 au centre, qui dessert le commutateur 0 côté postes et le commutateur 3 côté serveurs.",
      "Raccordement des accès utilisateurs : postes filaires sur le commutateur 0, et un point d'accès Cisco pour le téléphone, la tablette et un portable.",
      "Mise en place des serveurs sur le commutateur 3 : un annuaire Active Directory pour le domaine, et une machine volontairement vulnérable (Metasploitable) en 10.0.254.4, qui servira de cible.",
      "Déploiement de la sonde de détection IDS / IPS, Wazuh tenant le rôle de console de supervision du parc.",
      "Raccordement des machines Windows et Linux au collecteur, pour que leurs journaux remontent vers la console.",
      "Déroulé du scénario d'attaque depuis le poste Kali Linux, placé en bordure, contre le système d'information reconstitué.",
      "Lecture des alertes remontées dans Wazuh, puis explication du déroulé devant le public des portes ouvertes.",
    ],
    commands: [],
    results: [],
    challenges: [],
    solutions: [],
  },
  {
    id: "vlan-segmentation",
    index: "03",
    reel: false,
    title: "Segmentation VLAN et routage inter-VLAN",
    category: "Commutation",
    summary:
      "Découpage d'un réseau de campus en quatre domaines de diffusion, avec un trunk 802.1Q et un routage inter-VLAN sur un seul bras.",
    objective:
      "Isoler les flux administratifs, pédagogiques et invités sur un même commutateur physique, puis rétablir une communication contrôlée entre eux.",
    difficulty: "Intermédiaire",
    date: "2025-02",
    tools: ["Cisco IOS", "Packet Tracer", "802.1Q", "VTP"],
    topology: {
      nodes: [
        { id: "r1", label: "R1", kind: "router", x: 50, y: 14 },
        { id: "sw1", label: "SW1", kind: "switch", x: 50, y: 46 },
        { id: "h10", label: "VLAN 10", kind: "host", x: 14, y: 82 },
        { id: "h20", label: "VLAN 20", kind: "host", x: 38, y: 82 },
        { id: "h30", label: "VLAN 30", kind: "host", x: 62, y: 82 },
        { id: "h99", label: "VLAN 99", kind: "host", x: 86, y: 82 },
      ],
      links: [
        { from: "r1", to: "sw1", dashed: true, label: "trunk" },
        { from: "sw1", to: "h10" },
        { from: "sw1", to: "h20" },
        { from: "sw1", to: "h30" },
        { from: "sw1", to: "h99" },
      ],
    },
    steps: [
      "Relevé de l'existant et plan d'adressage par VLAN en /24.",
      "Création des VLAN 10, 20, 30 et 99 et nommage cohérent avec le plan.",
      "Affectation des ports d'accès et passage de la liaison montante en trunk 802.1Q.",
      "Configuration des sous-interfaces sur R1 et activation du routage.",
      "Vérification de l'isolation puis de la jointure contrôlée entre VLAN.",
    ],
    commands: [
      {
        host: "SW1",
        cmd: "vlan 10\n name ADMINISTRATION\nvlan 20\n name PEDAGOGIE\nvlan 30\n name INVITES\nvlan 99\n name GESTION",
        note: "Déclaration des quatre domaines de diffusion.",
      },
      {
        host: "SW1",
        cmd: "interface range fa0/1-8\n switchport mode access\n switchport access vlan 10",
        note: "Affectation groupée des ports d'accès.",
      },
      {
        host: "SW1",
        cmd: "interface gi0/1\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30,99",
        note: "Liaison montante restreinte aux seuls VLAN utiles.",
      },
      {
        host: "R1",
        cmd: "interface gi0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0",
        note: "Passerelle du VLAN 10 sur un routeur en un seul bras.",
      },
      {
        host: "SW1",
        cmd: "show interfaces trunk",
        note: "Contrôle des VLAN réellement transportés sur le trunk.",
      },
    ],
    results: [
      "Quatre domaines de diffusion distincts, confirmés par l'absence d'ARP croisé entre VLAN.",
      "Routage inter-VLAN fonctionnel avec une seule interface physique sur R1.",
      "VLAN 99 réservé a la gestion, sans route vers les VLAN utilisateurs.",
    ],
    challenges: [
      "Le trunk remontait en mode dynamique et négociait un encapsulage inattendu.",
      "Les postes du VLAN 20 ne joignaient pas leur passerelle malgre une configuration correcte.",
    ],
    solutions: [
      "Forçage explicite de l'encapsulation dot1q et du mode trunk, puis restriction de la liste des VLAN autorises.",
      "Le port de la liaison montante etait reste en mode access : repassage en trunk et purge de la table ARP.",
    ],
  },
  {
    id: "ospf-multiaire",
    index: "04",
    reel: false,
    title: "OSPF multi-aires et résumé de routes",
    category: "Routage",
    summary:
      "Mise en place d'un backbone OSPF à trois aires, avec résumé sur les routeurs de bordure et contrôle des coûts de liaison.",
    objective:
      "Obtenir une convergence rapide et une table de routage lisible en résumant les préfixes au bon endroit plutot qu'en les propageant tous.",
    difficulty: "Avancé",
    date: "2025-03",
    tools: ["Cisco IOS", "GNS3", "OSPFv2", "Wireshark"],
    topology: {
      nodes: [
        { id: "abr1", label: "ABR1", kind: "router", x: 32, y: 20 },
        { id: "abr2", label: "ABR2", kind: "router", x: 68, y: 20 },
        { id: "core", label: "AREA 0", kind: "cloud", x: 50, y: 50 },
        { id: "r10", label: "AREA 10", kind: "router", x: 16, y: 80 },
        { id: "r20", label: "AREA 20", kind: "router", x: 84, y: 80 },
      ],
      links: [
        { from: "abr1", to: "core" },
        { from: "abr2", to: "core" },
        { from: "abr1", to: "abr2", dashed: true, label: "backbone" },
        { from: "abr1", to: "r10" },
        { from: "abr2", to: "r20" },
      ],
    },
    steps: [
      "Découpage logique en aire 0 et deux aires périphériques.",
      "Activation d'OSPF et déclaration des réseaux par aire.",
      "Ajustement des coûts pour forcer un chemin primaire déterministe.",
      "Résumé des préfixes sur les routeurs de bordure.",
      "Capture Wireshark des paquets Hello et des LSA pour valider les adjacences.",
    ],
    commands: [
      {
        host: "ABR1",
        cmd: "router ospf 10\n router-id 10.0.0.1\n network 10.0.0.0 0.0.0.3 area 0\n network 10.10.0.0 0.0.255.255 area 10",
        note: "Un routeur de bordure participe a deux aires.",
      },
      {
        host: "ABR1",
        cmd: "router ospf 10\n area 10 range 10.10.0.0 255.255.0.0",
        note: "Résumé de l'aire 10 : un seul prefixe annoncé vers le backbone.",
      },
      {
        host: "ABR1",
        cmd: "interface gi0/1\n ip ospf cost 50",
        note: "Le coût rend le chemin de secours moins attractif.",
      },
      {
        host: "ABR1",
        cmd: "show ip ospf neighbor",
        note: "Les adjacences doivent être en état FULL.",
      },
      {
        host: "ABR1",
        cmd: "show ip route ospf",
        note: "Contrôle du résumé : IA au lieu d'une liste de préfixes.",
      },
    ],
    results: [
      "Adjacences stables en état FULL sur les trois aires.",
      "Table de routage du backbone réduite a un prefixe résumé par aire.",
      "Bascule sur le chemin de secours en moins de cinq secondes après coupure du lien primaire.",
    ],
    challenges: [
      "Deux routeurs restaient bloqués en état EXSTART.",
      "Le résumé n'apparaissait pas malgre une commande acceptée.",
    ],
    solutions: [
      "MTU incohérente entre les deux interfaces : alignement du MTU de part et d'autre.",
      "Le résumé n'est pris en compte que sur un routeur de bordure : la commande avait été posée sur un routeur interne.",
    ],
  },
  {
    id: "dhcp-dns",
    index: "05",
    reel: false,
    title: "Socle DHCP et résolution DNS interne",
    category: "Services",
    summary:
      "Déploiement d'un serveur DHCP avec réservations et d'une zone DNS interne, puis relais DHCP à travers un routeur.",
    objective:
      "Automatiser l'adressage de trois sous-réseaux et offrir une résolution de noms interne cohérente avec le plan d'adressage.",
    difficulty: "Intermédiaire",
    date: "2025-04",
    tools: ["Debian 12", "isc-dhcp-server", "BIND9", "dig"],
    topology: {
      nodes: [
        { id: "srv", label: "SRV-CORE", kind: "server", x: 50, y: 16 },
        { id: "r1", label: "R1 relay", kind: "router", x: 50, y: 48 },
        { id: "lan1", label: "LAN A", kind: "host", x: 20, y: 82 },
        { id: "lan2", label: "LAN B", kind: "host", x: 50, y: 82 },
        { id: "lan3", label: "LAN C", kind: "host", x: 80, y: 82 },
      ],
      links: [
        { from: "srv", to: "r1" },
        { from: "r1", to: "lan1", dashed: true, label: "relay" },
        { from: "r1", to: "lan2", dashed: true, label: "relay" },
        { from: "r1", to: "lan3", dashed: true, label: "relay" },
      ],
    },
    steps: [
      "Installation du service DHCP et definition de trois étendues.",
      "Réservation d'adresses pour les imprimantes et les points d'accès.",
      "Configuration du relais DHCP sur le routeur pour les sous-réseaux distants.",
      "Création de la zone DNS directe et de la zone inverse.",
      "Validation des baux et des enregistrements avec dig et les journaux.",
    ],
    commands: [
      {
        host: "SRV-CORE",
        cmd: "subnet 192.168.10.0 netmask 255.255.255.0 {\n  range 192.168.10.50 192.168.10.200;\n  option routers 192.168.10.1;\n  option domain-name-servers 192.168.10.5;\n}",
        note: "Etendue du LAN A avec passerelle et résolveur.",
      },
      {
        host: "SRV-CORE",
        cmd: "host imprimante-a {\n  hardware ethernet 00:1b:44:11:3a:b7;\n  fixed-address 192.168.10.20;\n}",
        note: "Réservation par adresse matérielle.",
      },
      {
        host: "R1",
        cmd: "interface gi0/0.20\n ip helper-address 192.168.10.5",
        note: "Le relais transporte la diffusion DHCP vers le serveur.",
      },
      {
        host: "SRV-CORE",
        cmd: "named-checkzone netarchive.lan /etc/bind/db.netarchive.lan",
        note: "Contrôle syntaxique de la zone avant rechargement.",
      },
      {
        host: "poste-a",
        cmd: "dig @192.168.10.5 srv-core.netarchive.lan +short",
        note: "Vérification de la résolution directe depuis un client.",
      },
    ],
    results: [
      "Attribution automatique sur les trois sous-réseaux, relais compris.",
      "Reservations respectées après renouvellement complet des baux.",
      "Résolution directe et inverse cohérente sur l'ensemble du domaine interne.",
    ],
    challenges: [
      "Les clients du LAN B restaient en adressage automatique privé.",
      "La zone inverse renvoyait un refus de service.",
    ],
    solutions: [
      "L'adresse de relais avait été posée sur l'interface physique et non sur la sous-interface du VLAN.",
      "Le fichier de zone inverse nommait un réseau errone : correction du bloc in-addr.arpa et rechargement.",
    ],
  },
  {
    id: "pare-feu-nat",
    index: "06",
    reel: false,
    title: "Pare-feu avec état et traduction d'adresses",
    category: "Sécurité",
    summary:
      "Politique de filtrage par défaut en rejet, suivi de connexions, traduction de sortie et redirection de port maîtrisée.",
    objective:
      "Exposer un seul service publié tout en gardant le reste du réseau interne injoignable depuis l'extérieur.",
    difficulty: "Avancé",
    date: "2025-05",
    tools: ["nftables", "Debian 12", "conntrack", "nmap"],
    topology: {
      nodes: [
        { id: "wan", label: "WAN", kind: "cloud", x: 50, y: 12 },
        { id: "fw", label: "PARE-FEU", kind: "firewall", x: 50, y: 44 },
        { id: "dmz", label: "DMZ web", kind: "server", x: 20, y: 80 },
        { id: "lan", label: "LAN", kind: "host", x: 80, y: 80 },
      ],
      links: [
        { from: "wan", to: "fw" },
        { from: "fw", to: "dmz" },
        { from: "fw", to: "lan" },
      ],
    },
    steps: [
      "Écriture d'une politique par défaut en rejet sur les trois chaînes.",
      "Autorisation du trafic établi et des flux sortants légitimes.",
      "Publication du service web de la DMZ par redirection de port.",
      "Traduction de sortie pour le LAN.",
      "Vérification offensive de la surface exposée avec nmap.",
    ],
    commands: [
      {
        host: "PARE-FEU",
        cmd: "table inet filtre {\n  chain entrée {\n    type filter hook input priority 0; policy drop;\n    ct state established,related accept\n    iif lo accept\n  }\n}",
        note: "Rejet par défaut, puis réouverture explicite et minimale.",
      },
      {
        host: "PARE-FEU",
        cmd: "chain transit {\n  type filter hook forward priority 0; policy drop;\n  ct state established,related accept\n  ip saddr 192.168.10.0/24 oif wan0 accept\n}",
        note: "Le LAN sort, l'extérieur n'entre pas.",
      },
      {
        host: "PARE-FEU",
        cmd: "chain predna {\n  type nat hook prerouting priority -100;\n  iif wan0 tcp dport 443 dnat to 10.0.0.10:443\n}",
        note: "Publication du seul service web de la DMZ.",
      },
      {
        host: "PARE-FEU",
        cmd: "chain postdna {\n  type nat hook postrouting priority 100;\n  oif wan0 masquerade\n}",
        note: "Traduction de sortie pour les adresses privees.",
      },
      {
        host: "audit",
        cmd: "nmap -Pn -p- --open 203.0.113.10",
        note: "Contrôle de la surface réellement exposée.",
      },
    ],
    results: [
      "Un seul port ouvert vu de l'extérieur sur la totalite de la plage analysee.",
      "Le LAN accede a l'extérieur sans être joignable en entrée.",
      "La DMZ ne peut pas initier de connexion vers le LAN.",
    ],
    challenges: [
      "La redirection fonctionnait depuis l'extérieur mais pas depuis le LAN.",
      "Les réponses du service publié partaient par la mauvaise interface.",
    ],
    solutions: [
      "Ajout d'une règle de traduction en épingle pour les accès internes au nom public.",
      "Routage asymétrique corrigé par une règle de retour explicite cote DMZ.",
    ],
  },
  {
    id: "vpn-ipsec",
    index: "07",
    reel: false,
    title: "Tunnel IPsec site à site",
    category: "Sécurité",
    summary:
      "Interconnexion chiffrée de deux sites distants, avec association de sécurité négociée et vérification du trafic transporte.",
    objective:
      "Relier deux réseaux privés a travers un lien public sans exposer les flux internes, et prouver le chiffrement par capture.",
    difficulty: "Avancé",
    date: "2025-06",
    tools: ["strongSwan", "IKEv2", "Wireshark", "Debian 12"],
    topology: {
      nodes: [
        { id: "a", label: "SITE A", kind: "router", x: 16, y: 50 },
        { id: "net", label: "INTERNET", kind: "cloud", x: 50, y: 50 },
        { id: "b", label: "SITE B", kind: "router", x: 84, y: 50 },
        { id: "la", label: "LAN A", kind: "host", x: 16, y: 85 },
        { id: "lb", label: "LAN B", kind: "host", x: 84, y: 85 },
      ],
      links: [
        { from: "a", to: "net" },
        { from: "net", to: "b" },
        { from: "a", to: "b", dashed: true, label: "tunnel IPsec" },
        { from: "a", to: "la" },
        { from: "b", to: "lb" },
      ],
    },
    steps: [
      "Définition des réseaux a joindre et choix des algorithmes.",
      "Configuration symétrique des deux extrémités en IKEv2.",
      "Mise en place du secret partagé hors du fichier de configuration.",
      "Montée du tunnel et contrôle de l'association de sécurité.",
      "Capture du trafic sur le lien public pour vérifier le chiffrement.",
    ],
    commands: [
      {
        host: "SITE A",
        cmd: "conn site-a-vers-b\n  keyexchange=ikev2\n  left=203.0.113.1\n  leftsubnet=192.168.10.0/24\n  right=198.51.100.1\n  rightsubnet=192.168.20.0/24\n  auto=start",
        note: "Les sous-réseaux déclarés définissent le trafic intéressant.",
      },
      {
        host: "SITE A",
        cmd: "ike=aes256-sha256-modp2048!\nesp=aes256-sha256!",
        note: "Le point d'exclamation interdit toute négociation a la baisse.",
      },
      {
        host: "SITE A",
        cmd: "ipsec statusall",
        note: "État de l'association de sécurité et compteurs d'octets.",
      },
      {
        host: "SITE A",
        cmd: "ping -I 192.168.10.1 192.168.20.1",
        note: "Trafic forcé depuis le réseau interne pour déclencher le tunnel.",
      },
      {
        host: "audit",
        cmd: "tshark -i eth0 -f 'esp' -c 20",
        note: "Sur le lien public, seuls des paquets ESP sont visibles.",
      },
    ],
    results: [
      "Association de sécurité montée en IKEv2 et stable sur la durée du TP.",
      "Les deux réseaux privés se joignent sans route publique vers eux.",
      "La capture ne montre que de l'ESP : aucun en-tete interne lisible.",
    ],
    challenges: [
      "Le tunnel montait puis tombait a intervalle régulier.",
      "Le trafic ne passait que dans un seul sens.",
    ],
    solutions: [
      "Durees de vie des associations désaccordées entre les deux sites : alignement des valeurs.",
      "Une règle de traduction s'appliquait avant le tunnel et masquait le réseau source : exemption du trafic intéressant.",
    ],
  },
  {
    id: "supervision",
    index: "08",
    reel: false,
    title: "Supervision et métrologie du parc",
    category: "Supervision",
    summary:
      "Collecte SNMP, tableaux de bord de métrologie et alertes sur seuils, avec notification sur incident reel.",
    objective:
      "Detecter une dégradation avant l'utilisateur, et garder une trace mesurable de la disponibilité des équipements.",
    difficulty: "Intermédiaire",
    date: "2025-06",
    tools: ["Zabbix", "SNMPv3", "Grafana", "Debian 12"],
    topology: {
      nodes: [
        { id: "mon", label: "SUPERVISION", kind: "server", x: 50, y: 18 },
        { id: "sw", label: "SW coeur", kind: "switch", x: 22, y: 60 },
        { id: "rt", label: "R bordure", kind: "router", x: 50, y: 60 },
        { id: "srv", label: "SRV app", kind: "server", x: 78, y: 60 },
        { id: "ops", label: "Astreinte", kind: "host", x: 50, y: 88 },
      ],
      links: [
        { from: "mon", to: "sw", dashed: true, label: "snmp" },
        { from: "mon", to: "rt", dashed: true, label: "snmp" },
        { from: "mon", to: "srv", dashed: true, label: "agent" },
        { from: "mon", to: "ops", dashed: true, label: "alerte" },
      ],
    },
    steps: [
      "Activation de SNMPv3 avec authentification et chiffrement sur les équipements.",
      "Déclaration des hôtes et application de modèles de surveillance.",
      "Définition des seuils de déclenchement et des niveaux de gravité.",
      "Construction des tableaux de bord de métrologie.",
      "Simulation d'une saturation de lien pour valider la chaîne d'alerte.",
    ],
    commands: [
      {
        host: "SW coeur",
        cmd: "snmp-server group SUPERV v3 priv\nsnmp-server user collecteur SUPERV v3 auth sha AUTH_SECRET priv aes 128 PRIV_SECRET",
        note: "SNMPv3 authentifié et chiffré. Les secrets restent hors du depot.",
      },
      {
        host: "SUPERVISION",
        cmd: "snmpwalk -v3 -l authPriv -u collecteur -a SHA -x AES 10.0.0.2 ifDescr",
        note: "Contrôle de la collecte avant intégration dans l'outil.",
      },
      {
        host: "SUPERVISION",
        cmd: "min(/SW-COEUR/net.if.in[ifHCInOctets.1],5m) > 800M",
        note: "Seuil de saturation sur cinq minutes, pas sur un point isole.",
      },
      {
        host: "SUPERVISION",
        cmd: "zabbix_get -s 10.0.0.20 -k agent.ping",
        note: "Vérification directe de l'agent depuis le collecteur.",
      },
    ],
    results: [
      "Collecte chiffrée sur l'ensemble des équipements du périmètre.",
      "Alerte reçue en moins de deux minutes lors de la saturation simulée.",
      "Historique de disponibilité exploitable sur la durée du TP.",
    ],
    challenges: [
      "Les compteurs de trafic débordaient sur les liaisons rapides.",
      "Les alertes se declenchaient en rafale sur une micro-coupure.",
    ],
    solutions: [
      "Passage aux compteurs haute capacité au lieu des compteurs 32 bits.",
      "Ajout d'une condition de durée et d'une hysteresis pour éviter les alertes répétées.",
    ],
  },
];

/* Les brouillons restent dans le fichier mais ne sont pas publies, et les
   numeros se recalculent : plus de renumerotation a la main a chaque ajout,
   donc plus de trou dans la serie quand une fiche est retiree ou ajoutee. */
export const PROJETS: Projet[] = FICHES.filter(f => !f.brouillon).map(
  (f, i) => ({ ...f, index: String(i + 1).padStart(2, "0") })
);

/** Nombre de fiches encore a l'etat de gabarit, et drapeau derive : le site
 *  cesse d'afficher son avertissement des que ce nombre tombe a zero. */
export const NB_FICHES_DEMO = PROJETS.filter(p => !p.reel).length;
export const CATALOGUE_EST_DEMO = NB_FICHES_DEMO > 0;
