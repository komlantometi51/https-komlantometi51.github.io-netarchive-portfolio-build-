/* =============================================================================
   PROFIL — IDENTITE, PARCOURS, TRAVAUX ACADEMIQUES ET DEPOTS
   -----------------------------------------------------------------------------
   Contrairement au catalogue de demonstration (voir projects.ts), tout ce
   fichier decrit un parcours reel. Les depots listes plus bas existent sur le
   compte GitHub komlantometi51 ; ceux marques `prive: true` ne sont pas
   accessibles publiquement et sont donc affiches sans lien.
   ========================================================================== */

export const PROFIL = {
  nom: "Komlan Tometi",
  pseudo: "komlantometi51",
  titre: "Réseaux · Systèmes · Sécurité · Développement",
  portrait: "/portrait.jpg",
  accroche:
    "Étudiant en informatique, orienté réseaux, administration système et sécurité.",
  bio: [
    "Je travaille sur deux terrains à la fois : la maquette et le code. D'un côté des topologies montées sous GNS3 et Packet Tracer, des protocoles de routage à faire converger, des serveurs Windows et Linux, une console de supervision qui doit voir passer l'attaque. De l'autre des applications web livrées en TypeScript, React et Node, avec une base de données derrière.",
    "Ce qui relie les deux, c'est la même habitude : écrire ce qui a été fait, garder la commande jouée, nommer la panne rencontrée. Les pages qui suivent exposent le parcours, les travaux pratiques menés en cours et les dépôts publics qui en portent la trace.",
  ],
} as const;

export const CONTACT = {
  email: "komlantometi51@gmail.com",
  telephone: "+228 93 23 19 04",
  telephoneLien: "tel:+22893231904",
  github: "https://github.com/komlantometi51",
} as const;

/* -------------------------------------------------------------------------- */
/*  COMPETENCES                                                               */
/* -------------------------------------------------------------------------- */

export interface GroupeCompetence {
  id: string;
  titre: string;
  items: string[];
}

export const COMPETENCES: GroupeCompetence[] = [
  {
    id: "reseaux",
    titre: "Réseaux",
    items: [
      "VLAN et trunking 802.1Q",
      "Adressage IP et VLSM",
      "Routage OSPF",
      "Routage EIGRP",
      "Routage BGP",
      "Interconnexion de réseaux",
      "Principes de transmission des données",
      "Voix sur IP",
      "Cisco IOS",
      "GNS3",
      "Packet Tracer",
    ],
  },
  {
    id: "systemes",
    titre: "Systèmes",
    items: [
      "Windows Server",
      "Stratégies de groupe (GPO)",
      "Windows 10",
      "Ubuntu Server",
      "Ubuntu Desktop",
      "Virtualisation",
    ],
  },
  {
    id: "securite",
    titre: "Sécurité",
    items: [
      "Fondamentaux de la cybersécurité",
      "Cryptographie",
      "Sécurité physique",
      "Wazuh (SIEM / IDS)",
      "Collecte et corrélation de journaux",
      "Simulation de cyberattaque",
      "Lecture d'alertes",
      "Entraînement CTF",
    ],
  },
  {
    id: "developpement",
    titre: "Développement",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React / Next.js",
      "Node.js",
      "Python",
      "Programmation orientée objet",
    ],
  },
  {
    id: "donnees",
    titre: "Données",
    items: [
      "Modélisation relationnelle",
      "Conception de bases de données",
      "SQL",
      "Supabase / PostgreSQL",
    ],
  },
  {
    id: "materiel",
    titre: "Matériel",
    items: [
      "Architecture des ordinateurs",
      "Comparaison de configurations",
      "Étude de marché matériel",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  PARCOURS ACADEMIQUE                                                       */
/* -------------------------------------------------------------------------- */

export interface EtapeCursus {
  id: string;
  periode: string;
  titre: string;
  texte: string;
  modules: string[];
}

export const CURSUS: EtapeCursus[] = [
  {
    id: "a1s1",
    periode: "Année 1 — Semestre 1",
    titre: "Premiers pas : le code et la machine",
    texte:
      "Découverte du développement par la pratique, et découverte de l'ordinateur par ses composants. Deux entrées complémentaires sur le même objet.",
    modules: [
      "Bases du développement web et mobile — HTML, CSS, JavaScript",
      "Initiation à Python",
      "Architecture des ordinateurs",
    ],
  },
  {
    id: "a1s2",
    periode: "Année 1 — Semestre 2",
    titre: "Structurer ce que l'on écrit",
    texte:
      "Passage du script empilé à la structure : classes, objets, responsabilités séparées. Python sert de langage d'appui pour cette bascule.",
    modules: ["Python — approfondissement", "Programmation orientée objet"],
  },
  {
    id: "a2-sys",
    periode: "Année 2",
    titre: "Administration système et bases de données",
    texte:
      "Changement d'échelle : on ne configure plus une machine pour soi, mais un parc pour une entreprise, avec les règles et les données qui vont avec.",
    modules: [
      "Windows Server — déploiement en entreprise",
      "Stratégies de groupe (GPO)",
      "Bases de données — conception et réalisation",
    ],
  },
  {
    id: "a2-transmission",
    periode: "Année 2",
    titre: "Transmission et interconnexion des réseaux",
    texte:
      "Le gros de la configuration réseau : comprendre d'abord comment la donnée circule, puis faire dialoguer des réseaux qui ne se connaissent pas. Beaucoup de temps passé en ligne de commande sur les protocoles de routage.",
    modules: [
      "Principes de transmission des données",
      "Interconnexion de réseaux",
      "Commutation : VLAN et trunking 802.1Q",
      "Adressage IP et VLSM sous GNS3",
      "Routage OSPF",
      "Routage EIGRP",
      "Routage BGP",
      "Technologie voix sur IP",
    ],
  },
  {
    id: "a2-securite",
    periode: "Année 2",
    titre: "Sécurité informatique",
    texte:
      "Entrée dans la sécurité par ses deux faces : la théorie qui protège la donnée — chiffrement, menaces, surface d'attaque — et le terrain, où l'on surveille un parc et où l'on regarde une attaque se dérouler.",
    modules: [
      "Introduction à la cybersécurité (Computer Security)",
      "Cryptographie",
      "Sécurité physique des systèmes d'information",
      "Supervision et détection avec Wazuh",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  TRAVAUX PRATIQUES ET MINI-PROJETS MENES EN COURS                          */
/* -------------------------------------------------------------------------- */

export interface Travail {
  id: string;
  index: string;
  titre: string;
  cadre: string;
  domaine: string;
  resume: string;
  pile: string[];
  points: string[];
}

export const TRAVAUX: Travail[] = [
  {
    id: "jpo-cyberattaque",
    index: "01",
    titre: "Simulation de cyberattaque en entreprise",
    cadre: "Mini-projet — Journées portes ouvertes de l'école",
    domaine: "Sécurité · Détection",
    resume:
      "Reconstitution d'un système d'information d'entreprise sur machines virtuelles, puis déroulé d'un scénario d'attaque contre ce système et lecture des alertes depuis une console de supervision centralisée.",
    pile: [
      "Wazuh (SIEM / IDS)",
      "Ubuntu Server",
      "Windows Server",
      "Windows 10",
      "Ubuntu Desktop",
      "Virtualisation",
    ],
    points: [
      "Montage de la maquette d'entreprise : un serveur sous Windows Server, un poste utilisateur sous Windows 10, un poste et un serveur sous Ubuntu.",
      "Déploiement du SIEM / IDS Wazuh sur l'Ubuntu Server, qui tient le rôle de console de supervision du parc.",
      "Raccordement des machines Windows et Linux au collecteur pour faire remonter leurs journaux vers la console.",
      "Déroulé du scénario d'attaque, puis lecture et explication des alertes remontées dans Wazuh devant le public des portes ouvertes.",
    ],
  },
  {
    id: "interconnexion-routage",
    index: "02",
    titre: "Interconnexion de réseaux et protocoles de routage",
    cadre: "Travaux pratiques — transmission et interconnexion",
    domaine: "Réseaux · Routage",
    resume:
      "Faire communiquer des réseaux qui ne se connaissent pas, puis comparer les protocoles qui s'en chargent : un protocole à état de liens, un protocole propriétaire à vecteur de distance, et le protocole qui relie les systèmes autonomes entre eux.",
    pile: ["OSPF", "EIGRP", "BGP", "Cisco IOS", "GNS3", "Packet Tracer"],
    points: [
      "Plan d'adressage préalable, découpé en VLSM, avant toute configuration de routage.",
      "Mise en place d'OSPF : aires, adjacences, coûts de liaison et table de routage obtenue.",
      "Mise en place d'EIGRP sur la même maquette, pour comparer convergence et métriques avec OSPF.",
      "Configuration de BGP pour l'interconnexion entre systèmes autonomes, puis contrôle des annonces reçues et émises.",
      "Vérification de bout en bout au ping et lecture des tables de routage à chaque étape.",
    ],
  },
  {
    id: "windows-server",
    index: "03",
    titre: "Déploiement de Windows Server en entreprise",
    cadre: "Travaux pratiques — administration système",
    domaine: "Systèmes Windows",
    resume:
      "Installation et configuration d'un serveur Windows dans un contexte d'entreprise, puis mise en place des règles qui encadrent les postes et les utilisateurs du parc.",
    pile: ["Windows Server", "Windows 10", "Stratégies de groupe (GPO)"],
    points: [
      "Installation du serveur et préparation du rôle qu'il tient dans le réseau de l'entreprise.",
      "Création des stratégies de groupe et application aux postes clients du parc.",
      "Vérification depuis un poste Windows 10 que les règles descendent et s'appliquent réellement.",
    ],
  },
  {
    id: "bases-de-donnees",
    index: "04",
    titre: "Conception et réalisation de bases de données",
    cadre: "Travaux pratiques — module bases de données",
    domaine: "Données",
    resume:
      "Passage d'un besoin exprimé en français à un schéma relationnel, puis à une base réellement créée, remplie et interrogée.",
    pile: ["Modélisation relationnelle", "SQL"],
    points: [
      "Analyse du besoin, puis identification des entités, des attributs et des relations.",
      "Traduction du modèle en tables, clés primaires et clés étrangères.",
      "Création de la base, insertion des jeux d'essai et écriture des requêtes de restitution.",
    ],
  },
  {
    id: "architecture-marche",
    index: "05",
    titre: "Étude de marché matériel",
    cadre: "Mini-projet — première année, architecture des ordinateurs",
    domaine: "Matériel",
    resume:
      "Répondre à un besoin d'équipement non pas sur catalogue théorique, mais en relevant les offres réellement disponibles sur le marché, puis en justifiant une configuration.",
    pile: ["Architecture des ordinateurs", "Étude comparative"],
    points: [
      "Lecture du besoin et traduction en caractéristiques attendues : processeur, mémoire, stockage, affichage.",
      "Relevé des offres disponibles sur le marché et comparaison des configurations proposées.",
      "Choix argumenté d'une configuration, rapporté au besoin de départ et au budget annoncé.",
    ],
  },
  {
    id: "bases-dev",
    index: "06",
    titre: "Bases du développement web et mobile",
    cadre: "Travaux pratiques — première année",
    domaine: "Développement",
    resume:
      "Premières interfaces écrites à la main, du balisage à l'interaction, sans cadre applicatif pour masquer le fonctionnement.",
    pile: ["HTML", "CSS", "JavaScript", "Python"],
    points: [
      "Structuration de pages en HTML et mise en forme en CSS, à la main.",
      "Ajout d'interactions en JavaScript : réaction aux événements, manipulation du document.",
      "Écriture de scripts Python en parallèle, puis passage à la programmation orientée objet au semestre suivant.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  DEPOTS GITHUB                                                             */
/* -------------------------------------------------------------------------- */

export type FamilleDepot =
  "Réseaux & sécurité" | "Applications web" | "Ce site";

export interface Depot {
  id: string;
  nom: string;
  famille: FamilleDepot;
  resume: string;
  pile: string[];
  periode: string;
  url?: string;
  demo?: string;
  prive?: boolean;
}

export const FAMILLES_DEPOT: FamilleDepot[] = [
  "Réseaux & sécurité",
  "Applications web",
  "Ce site",
];

export const DEPOTS: Depot[] = [
  {
    id: "vlsm",
    nom: "Adressage-IP-et-VLSM",
    famille: "Réseaux & sécurité",
    resume:
      "Plan d'adressage d'un réseau d'entreprise à quatre sites : découpage d'un bloc /24 en sous-réseaux de tailles variables, configuration des quatre routeurs Cisco et routage OSPF, puis vérification de bout en bout au ping.",
    pile: ["GNS3", "Cisco IOS", "VLSM", "OSPF"],
    periode: "2026",
    url: "https://github.com/komlantometi51/Adressage-IP-et-VLSM",
  },
  {
    id: "vlan-trunk",
    nom: "TP-Cisco — VLAN et trunking 802.1Q",
    famille: "Réseaux & sécurité",
    resume:
      "Travaux pratiques Cisco sur la commutation : création des VLAN, affectation des ports d'accès et configuration du trunking 802.1Q entre équipements.",
    pile: ["Cisco IOS", "VLAN", "802.1Q"],
    periode: "2026",
    url: "https://github.com/komlantometi51/TP-Cisco-Configuration-des-VLANs-et-du-Trunking-802.1Q",
  },
  {
    id: "ctf",
    nom: "ctf-training",
    famille: "Réseaux & sécurité",
    resume:
      "Entraînement personnel aux épreuves de capture de drapeau : scripts et notes de résolution en Python.",
    pile: ["Python", "CTF"],
    periode: "2026",
    prive: true,
  },
  {
    id: "duc-platform",
    nom: "duc-platform",
    famille: "Applications web",
    resume:
      "Plateforme de DUC Ingénierie (génie civil, bureau d'études, immobilier) : site public, suivi de chantier, agence immobilière, finances, messagerie et visite virtuelle en 3D, répartis sur quatre espaces séparés — administrateur, équipe, client et location.",
    pile: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Playwright",
      "Vercel",
    ],
    periode: "2026",
    url: "https://github.com/komlantometi51/duc-platform",
    demo: "https://duc-platform.vercel.app",
  },
  {
    id: "alumshop",
    nom: "alumshop-project",
    famille: "Applications web",
    resume:
      "Boutique en ligne séparée en deux applications : une API Express adossée à PostgreSQL, avec authentification par jeton, envoi d'images et paiement en ligne, et un frontend Next.js.",
    pile: ["Express", "PostgreSQL", "Next.js", "JWT"],
    periode: "2026",
    url: "https://github.com/komlantometi51/alumshop-project",
  },
  {
    id: "ecommerce-alu",
    nom: "ecommerce-alu",
    famille: "Applications web",
    resume:
      "Plateforme e-commerce organisée en backend, frontend et conteneurs, avec une chaîne d'intégration continue GitHub Actions : construction, tests et déploiement automatisés à chaque poussée.",
    pile: ["GitHub Actions", "Docker", "CI/CD"],
    periode: "2026",
    url: "https://github.com/komlantometi51/ecommerce-alu",
  },
  {
    id: "smart-library",
    nom: "Smart Library Manager",
    famille: "Applications web",
    resume:
      "Application de gestion de bibliothèque construite sur une architecture MVC : séparation stricte du modèle, de la vue et du contrôleur, comme demandé par l'énoncé.",
    pile: ["MVC"],
    periode: "2026",
    url: "https://github.com/komlantometi51/-Smart-Library-Manager",
  },
  {
    id: "ingenerie-civil",
    nom: "ingenerie-civil",
    famille: "Applications web",
    resume:
      "Application de génie civil bâtie en TypeScript sur Vite, avec stockage Firestore et règles de sécurité écrites et documentées à part.",
    pile: ["TypeScript", "Vite", "Firebase", "Firestore"],
    periode: "2026",
    url: "https://github.com/komlantometi51/ingenerie-civil",
  },
  {
    id: "node-site",
    nom: "node-site",
    famille: "Applications web",
    resume: "Site applicatif en JavaScript côté Node, déployé en continu.",
    pile: ["Node.js", "JavaScript", "Vercel"],
    periode: "2026",
    demo: "https://node-site-two.vercel.app",
    prive: true,
  },
  {
    id: "picasso",
    nom: "maurice-picasso-2026",
    famille: "Applications web",
    resume:
      "Compte à rebours du Nouvel An 2026, écrit en HTML, CSS et JavaScript et publié sur GitHub Pages.",
    pile: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    periode: "2025 — 2026",
    url: "https://github.com/komlantometi51/maurice-picasso-2026",
    demo: "https://komlantometi51.github.io/maurice-picasso-2026/video.html",
  },
  {
    id: "netarchive",
    nom: "NetArchive",
    famille: "Ce site",
    resume:
      "Le présent site : archive technique en React et TypeScript, construite avec Vite et Tailwind, servie sous une politique de sécurité de contenu stricte et sans dépendance externe à l'exécution.",
    pile: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    periode: "2026",
    url: "https://github.com/komlantometi51/https-komlantometi51.github.io-netarchive-portfolio-build-",
  },
];
