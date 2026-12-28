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
  ecole: "IPNet Institute of Technology",
  accroche:
    "Étudiant à IPNet Institute of Technology, orienté réseaux, administration système et sécurité.",
  bio: [
    "Je travaille sur deux terrains à la fois : la maquette et le code. D'un côté des topologies montées sous GNS3 et Packet Tracer, des protocoles de routage à faire converger, un hyperviseur qui porte les machines, des pare-feu qui filtrent, une console de supervision qui doit voir passer l'attaque. De l'autre des applications web livrées en TypeScript, React et Node, avec une base de données derrière.",
    "Ce qui relie les deux, c'est la même habitude : écrire ce qui a été fait, garder la commande jouée, nommer la panne rencontrée. Les pages qui suivent exposent le parcours, les travaux pratiques menés en cours et les dépôts publics qui en portent la trace.",
  ],
} as const;

/* Aucune adresse GitHub ici : le portfolio ne doit ouvrir aucun chemin vers
   les depots, ni par un lien, ni par un pseudo qu'il suffirait de recopier. */
export const CONTACT = {
  email: "komlantometi51@gmail.com",
  telephone: "+228 93 23 19 04",
  telephoneLien: "tel:+22893231904",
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
      "FreePBX",
      "QoS",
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
      "Annuaire Active Directory",
      "Windows 10",
      "Ubuntu Server",
      "Ubuntu Desktop",
      "Debian",
      "Proxmox VE",
      "Virtualisation",
      "Accès SSH par clés",
    ],
  },
  {
    id: "securite",
    titre: "Sécurité",
    items: [
      "Fondamentaux de la cybersécurité",
      "Cryptographie",
      "Sécurité physique",
      "pfSense",
      "FortiGate",
      "Durcissement de l'accès SSH",
      "Wazuh (SIEM / IDS)",
      "Collecte et corrélation de journaux",
      "Simulation de cyberattaque",
      "Kali Linux",
      "Laboratoire d'entraînement (cyber range)",
      "Sonde IDS / IPS",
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
      "MySQL",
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
    titre: "Les fondations : le réseau, le code et la machine",
    texte:
      "Le réseau dès le premier semestre : découper un espace d'adressage, séparer un réseau en VLAN, configurer les équipements. En parallèle, l'ordinateur abordé par ses composants et le développement par la pratique.",
    modules: [
      "Adressage IP et subnetting",
      "Séparation d'un réseau en VLAN",
      "Configuration des équipements réseau",
      "Premières notions de routage OSPF",
      "Bases du développement web et mobile — HTML, CSS, JavaScript",
      "Initiation à Python",
      "Architecture des ordinateurs",
    ],
  },
  {
    id: "a1s2",
    periode: "Année 1 — Semestre 2",
    titre: "CCNA 1, interconnexions et bases de données",
    texte:
      "Le programme du CCNA 1 traité en entier, et le premier pas hors d'un réseau isolé : faire dialoguer deux sites distants, avec les premières notions d'EIGRP. Côté développement, passage du script empilé à la structure, et première confrontation aux données durables avec MySQL.",
    modules: [
      "CCNA 1 — programme complet",
      "Interconnexion de deux sites",
      "Premières notions de routage EIGRP",
      "Bases de données — conception et réalisation",
      "MySQL",
      "Python — approfondissement",
      "Programmation orientée objet",
    ],
  },
  {
    id: "a2-sys",
    periode: "Année 2 — Semestre 3",
    titre: "Administration système en entreprise",
    texte:
      "Changement d'échelle : on ne configure plus une machine pour soi, mais un parc pour une entreprise, avec les règles qui s'appliquent à tous les postes.",
    modules: [
      "Windows Server — déploiement en entreprise",
      "Stratégies de groupe (GPO)",
      "Microsoft Azure Fundamentals (AZ-900) — en cours",
      "Red Hat Enterprise Linux 9 (RHEL 9), administration système — en cours",
    ],
  },
  {
    id: "a2-transmission",
    periode: "Année 2 — Semestre 3",
    titre: "Transmission et interconnexion des réseaux",
    texte:
      "Le semestre où tout ce qui n'avait été qu'effleuré est repris en profondeur. Comprendre d'abord comment la donnée circule, puis faire dialoguer des réseaux qui ne se connaissent pas. Beaucoup de temps passé en ligne de commande sur les protocoles de routage.",
    modules: [
      "Principes de transmission des données (NET362)",
      "Interconnexion de réseaux",
      "Commutation : VLAN et trunking 802.1Q",
      "Plans d'adressage VLSM sous GNS3",
      "Routage OSPF",
      "Routage EIGRP",
      "Routage BGP",
      "Technologie voix sur IP",
      "Téléphonie FreePBX",
      "Qualité de service (QoS)",
    ],
  },
  {
    id: "a2-securite",
    periode: "Année 2 — Semestre 3",
    titre: "Sécurité informatique",
    texte:
      "Entrée dans la sécurité par ses deux faces : la théorie qui protège la donnée — chiffrement, menaces, surface d'attaque — et le terrain, où l'on surveille un parc et où l'on regarde une attaque se dérouler.",
    modules: [
      "Introduction à la cybersécurité (Computer Security)",
      "Cryptographie",
      "Sécurité physique des systèmes d'information",
      "Pare-feu pfSense et FortiGate",
      "Authentification SSH par clés",
      "Supervision et détection avec Wazuh",
    ],
  },
  {
    id: "a2-infra",
    periode: "Année 2 — Semestre 3",
    titre: "Socle d'infrastructure",
    texte:
      "Tout le reste a besoin d'un endroit où tourner. Un hyperviseur porte les machines, des serveurs Debian portent les services, et l'administration de l'ensemble se fait à distance.",
    modules: [
      "Virtualisation sous Proxmox VE",
      "Serveurs Debian",
      "Administration à distance par SSH",
      "Téléphonie sur IP avec FreePBX",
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
  /** Mention affichee pour un travail qui n'est pas termine. */
  statut?: string;
  domaine: string;
  resume: string;
  pile: string[];
  points: string[];
  /** Schéma d'architecture affiché sous la fiche (image dans `public/`). */
  schema?: { src: string; alt: string; caption: string; href?: string };
}

const TRAVAUX_SOURCE: Travail[] = [
  {
    id: "cyber-range",
    index: "01",
    statut: "En cours",
    titre: "Cyber Range pédagogique : laboratoire d'attaque et de défense",
    cadre: "Mini-projet — Journées portes ouvertes, 2ᵉ année — en cours",
    domaine: "Sécurité · Virtualisation",
    resume:
      "Construction d'une plateforme virtuelle isolée reproduisant le réseau d'une petite entreprise, dans laquelle des cyberattaques contrôlées sont lancées à des fins de formation, puis détectées et corrigées. Un terrain d'entraînement destiné aux futurs étudiants en cybersécurité.",
    pile: ["Virtualisation", "Réseau isolé", "Attaque et défense"],
    points: [
      "Reproduction du réseau d'une petite entreprise sur une plateforme virtuelle entièrement isolée : ce qui s'y passe ne peut pas en sortir.",
      "Déroulé de cyberattaques contrôlées à l'intérieur de ce périmètre, dans un cadre pédagogique.",
      "Détection des attaques, puis application des contre-mesures qui y répondent.",
      "Destination du dispositif : servir de terrain d'entraînement aux étudiants en cybersécurité des promotions suivantes.",
    ],
    schema: {
      src: "/cyber-range-architecture.png",
      alt: "Architecture du Cyber Range : quatre zones isolées (attaquant Kali Linux, DMZ avec DVWA et Metasploitable 2, LAN avec Windows Server et clients, supervision Wazuh) reliées par un seul pare-feu pfSense avec Suricata.",
      caption: "Architecture du Cyber Range : quatre zones, un seul point de passage, le pare-feu pfSense.",
    },
  },
  {
    id: "novasante-polyclinique",
    index: "00",
    titre: "NovaSanté : sécuriser le réseau d'une polyclinique sur deux sites",
    cadre: "Mini-projet de fin de cours CSEC340 — 2ᵉ année, en groupe",
    statut: "En cours",
    domaine: "Sécurité · Réseaux",
    resume:
      "Analyse de quatre incidents d'une polyclinique, plan de sécurisation du siège de Lomé et de l'annexe de Tsévié, puis maquette du siège sous GNS3. L'annexe et le tunnel IPsec entre les deux sites sont en cours de montage.",
    pile: [
      "GNS3",
      "pfSense",
      "Cisco IOSvL2",
      "ModSecurity (WAF)",
      "Suricata",
      "OpenSSL (PKI)",
      "IPsec",
    ],
    points: [
      "Architecture en sept zones (administration, médical, biomédical, serveurs, invités, DMZ, gestion) avec refus par défaut entre les zones.",
      "Le dossier patient n'est joignable que par le WAF : poste, puis WAF, puis serveur, sans accès direct.",
      "Maquette du siège : pfSense, commutateur Cisco avec sécurité des ports, serveur durci, PKI interne et détection passive avec Suricata.",
      "À venir : annexe de Tsévié construite dans un second projet GNS3 et reliée au siège par un tunnel IPsec.",
    ],
    schema: {
      src: "/novasante-architecture.png",
      alt: "Architecture physique cible de la polyclinique NovaSanté : site de Lomé, site de Tsévié et tunnel IPsec entre les deux pare-feu.",
      caption:
        "Architecture physique cible, siège de Lomé et annexe de Tsévié.",
    },
  },
  {
    id: "success-bank-wan",
    index: "02",
    titre: "Offre WAN pour SUCCESS BANK : relier les agences au siège",
    cadre: "Mini-projet 2 — NET362, en binôme avec KOZON Axel",
    domaine: "Réseaux · WAN",
    resume:
      "Étude de cas du module : choisir et chiffrer le routeur du centre de données de Lomé qui relie les agences d'une banque à son siège, par fibre optique, avec un secours sur réseau mobile. Étude sur dossier, sans déploiement.",
    pile: ["Cisco ISR4461", "WAN", "Fibre optique", "Secours LTE", "Devis"],
    points: [
      "Architecture proposée : deux liaisons fibre à 1 Gbit/s et un module LTE activé par une route de priorité inférieure si la fibre tombe.",
      "Tableau de conformité sur huit exigences, avec la non-conformité signalée : deux alimentations de 650 W au lieu des 1 000 W demandés.",
      "Devis de 62 482 USD hors taxes, puis coût rendu à Lomé estimé à 60 098 659 FCFA TTC, dont une partie repose sur des hypothèses.",
      "Fin de vente de la gamme ISR 4000 signalée au client, et Catalyst C8300 proposé comme variante à étudier.",
    ],
    schema: {
      src: "/success-bank-schema.png",
      href: "/success-bank-offre.jpg",
      alt: "Schéma de l'offre WAN : les agences de la banque reliées au routeur ISR4461 de Lomé par deux liaisons fibre de 1 Gbit/s, avec un secours par réseau mobile LTE.",
      caption: "Deux liaisons fibre de 1 Gbit/s et un secours LTE vers le routeur ISR4461 de Lomé.",
    },
  },
  {
    id: "jpo-cyberattaque",
    index: "01",
    titre: "Simulation de cyberattaque en entreprise",
    cadre: "Mini-projet — Journées portes ouvertes, 1ʳᵉ année",
    domaine: "Sécurité · Détection",
    resume:
      "Reconstitution d'un système d'information d'entreprise sur machines virtuelles, puis déroulé d'un scénario d'attaque contre ce système et lecture des alertes depuis une console de supervision centralisée.",
    pile: [
      "Wazuh (SIEM / IDS)",
      "Kali Linux",
      "Metasploitable",
      "Active Directory",
      "Pare-feu",
      "Commutateurs Cisco",
      "Point d'accès Cisco",
      "Ubuntu Server",
      "Windows Server",
      "Virtualisation",
    ],
    points: [
      "Architecture complète d'une petite entreprise : modem et pare-feu en bordure, routeur, trois commutateurs en cascade, point d'accès sans fil, postes filaires et mobiles.",
      "Côté serveurs, un annuaire Active Directory pour le domaine et une machine volontairement vulnérable servant de cible, sur un commutateur dédié.",
      "Déploiement de la sonde de détection, Wazuh tenant le rôle de console de supervision du parc, alimentée par les journaux des machines Windows et Linux.",
      "Attaque menée depuis un poste Kali Linux placé en bordure du réseau, puis lecture des alertes et explication du déroulé devant le public des portes ouvertes.",
    ],
    schema: {
      src: "/jpo-architecture.png",
      alt: "Architecture de l'entreprise simulée : Internet, modem, pare-feu avec le poste Kali Linux, routeur, trois commutateurs, postes et point d'accès Cisco, sonde IDS/IPS, machine Metasploitable et serveur Active Directory.",
      caption: "Architecture de l'entreprise simulée et poste d'attaque Kali Linux.",
    },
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
    id: "pare-feu-entreprise",
    index: "03",
    titre: "Pare-feu d'entreprise : pfSense et FortiGate",
    cadre: "Travaux pratiques — sécurité des réseaux",
    domaine: "Sécurité · Filtrage",
    resume:
      "Placer un pare-feu en coupure entre le réseau interne et l'extérieur, puis écrire la politique qui décide de ce qui passe — sur une solution libre et sur un boîtier constructeur, pour voir les deux façons de poser le même raisonnement.",
    pile: [
      "pfSense",
      "FortiGate",
      "NAT",
      "Règles de filtrage",
      "Virtualisation",
    ],
    points: [
      "Mise en coupure du pare-feu entre le réseau interne, la zone exposée et la sortie vers l'extérieur.",
      "Politique de filtrage écrite interface par interface, en partant d'un refus par défaut.",
      "Traduction d'adresses pour la sortie du réseau interne et publication maîtrisée des seuls services voulus.",
      "Lecture des journaux du pare-feu pour vérifier qu'un flux refusé l'est bien, et pour quelle règle.",
    ],
  },
  {
    id: "proxmox-debian",
    index: "04",
    titre: "Socle virtualisé : Proxmox et serveurs Debian",
    cadre: "Travaux pratiques — infrastructure",
    domaine: "Systèmes · Virtualisation",
    resume:
      "Monter l'hyperviseur qui porte toutes les autres maquettes : machines virtuelles, réseaux internes, instantanés avant manipulation risquée, et des serveurs Debian par-dessus pour héberger les services.",
    pile: ["Proxmox VE", "Debian", "Machines virtuelles", "Ponts réseau"],
    points: [
      "Installation de l'hyperviseur Proxmox et création des machines virtuelles du laboratoire.",
      "Mise en place des ponts réseau qui relient les machines entre elles et vers l'extérieur.",
      "Instantanés pris avant chaque manipulation risquée, pour pouvoir revenir en arrière sans tout remonter.",
      "Installation et préparation des serveurs Debian qui portent les services déployés ensuite.",
    ],
  },
  {
    id: "freepbx",
    index: "05",
    titre: "Téléphonie d'entreprise sur IP avec FreePBX",
    cadre: "Travaux pratiques — technologie voix sur IP",
    domaine: "Réseaux · Voix",
    resume:
      "Donner corps au cours sur la voix sur IP : un standard téléphonique installé sur le réseau, des postes déclarés, et des appels qui aboutissent réellement d'un poste à l'autre.",
    pile: ["FreePBX", "Asterisk", "SIP", "Voix sur IP", "Debian"],
    points: [
      "Installation du standard FreePBX sur le réseau de la maquette.",
      "Déclaration des postes internes et attribution du plan de numérotation.",
      "Enregistrement des terminaux SIP auprès du standard et contrôle de leur état.",
      "Appels d'essai entre postes, puis lecture des journaux d'appel pour comprendre un échec d'enregistrement.",
    ],
  },
  {
    id: "ssh-par-cles",
    index: "06",
    titre: "Accès SSH par clés, sans mot de passe",
    cadre: "Travaux pratiques — administration à distance",
    domaine: "Sécurité · Accès",
    resume:
      "Se connecter à un serveur distant depuis un poste sans jamais taper de mot de passe : la preuve d'identité est apportée par une clé privée qui ne quitte pas le poste, et le serveur ne connaît que la clé publique correspondante.",
    pile: [
      "OpenSSH",
      "Paire de clés",
      "authorized_keys",
      "sshd_config",
      "Linux",
    ],
    points: [
      "Génération de la paire de clés sur le poste client, la clé privée protégée et jamais transmise.",
      "Dépôt de la seule clé publique sur le serveur, dans le fichier des clés autorisées du compte.",
      "Connexion à distance validée sans saisie de mot de passe : le serveur vérifie la signature, pas un secret partagé.",
      "Durcissement du service : l'authentification par mot de passe est refusée une fois l'accès par clé confirmé — l'ordre compte, sous peine de se verrouiller dehors.",
    ],
  },
  {
    id: "windows-server",
    index: "07",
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
    index: "08",
    titre: "Conception et réalisation de bases de données",
    cadre: "Travaux pratiques — module bases de données",
    domaine: "Données",
    resume:
      "Passage d'un besoin exprimé en français à un schéma relationnel, puis à une base réellement créée, remplie et interrogée.",
    pile: ["Modélisation relationnelle", "MySQL", "SQL"],
    points: [
      "Analyse du besoin, puis identification des entités, des attributs et des relations.",
      "Traduction du modèle en tables, clés primaires et clés étrangères.",
      "Création de la base, insertion des jeux d'essai et écriture des requêtes de restitution.",
    ],
  },
  {
    id: "architecture-marche",
    index: "09",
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
    index: "10",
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
  demo?: string;
  /** Le code n'est pas rendu public : la fiche s'affiche sans lien vers lui. */
  restreint?: boolean;
}

export const FAMILLES_DEPOT: FamilleDepot[] = [
  "Réseaux & sécurité",
  "Applications web",
  "Ce site",
];

/* Les numeros se recalculent a partir de l'ordre du tableau : inserer un
   travail en tete ne demande plus de renumeroter les suivants un par un. */
export const TRAVAUX: Travail[] = TRAVAUX_SOURCE.map((t, i) => ({
  ...t,
  index: String(i + 1).padStart(2, "0"),
}));

export const DEPOTS: Depot[] = [
  {
    id: "vlsm",
    nom: "Adressage-IP-et-VLSM",
    famille: "Réseaux & sécurité",
    resume:
      "Plan d'adressage d'un réseau d'entreprise à quatre sites : découpage d'un bloc /24 en sous-réseaux de tailles variables, configuration des quatre routeurs Cisco et routage OSPF, puis vérification de bout en bout au ping.",
    pile: ["GNS3", "Cisco IOS", "VLSM", "OSPF"],
    periode: "2026",
    demo: "/tp/vlsm",
  },
  {
    id: "vlan-trunk",
    nom: "TP-Cisco — VLAN et trunking 802.1Q",
    famille: "Réseaux & sécurité",
    resume:
      "Travaux pratiques Cisco sur la commutation : création des VLAN, affectation des ports d'accès et configuration du trunking 802.1Q entre équipements.",
    pile: ["Cisco IOS", "VLAN", "802.1Q"],
    periode: "2026",
    demo: "/tp/vlan",
  },
  {
    id: "ctf",
    nom: "ctf-training",
    famille: "Réseaux & sécurité",
    resume:
      "Entraînement personnel aux épreuves de capture de drapeau : scripts et notes de résolution en Python.",
    pile: ["Python", "CTF"],
    periode: "2026",
    restreint: true,
    demo: "https://ctf-training-m67f.vercel.app",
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
    restreint: true,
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
    restreint: true,
  },
  {
    id: "ecommerce-alu",
    nom: "ecommerce-alu",
    famille: "Applications web",
    resume:
      "Plateforme e-commerce organisée en backend, frontend et conteneurs, avec une chaîne d'intégration continue GitHub Actions : construction, tests et déploiement automatisés à chaque poussée.",
    pile: ["GitHub Actions", "Docker", "CI/CD"],
    periode: "2026",
    restreint: true,
  },
  {
    id: "smart-library",
    nom: "Smart Library Manager",
    famille: "Applications web",
    resume:
      "Application de gestion de bibliothèque construite sur une architecture MVC : séparation stricte du modèle, de la vue et du contrôleur, comme demandé par l'énoncé.",
    pile: ["MVC"],
    periode: "2026",
    restreint: true,
  },
  {
    id: "ingenerie-civil",
    nom: "ingenerie-civil",
    famille: "Applications web",
    resume:
      "Application de génie civil bâtie en TypeScript sur Vite, avec stockage Firestore et règles de sécurité écrites et documentées à part.",
    pile: ["TypeScript", "Vite", "Firebase", "Firestore"],
    periode: "2026",
    restreint: true,
  },
  {
    id: "node-site",
    nom: "node-site",
    famille: "Applications web",
    resume: "Site applicatif en JavaScript côté Node, déployé en continu.",
    pile: ["Node.js", "JavaScript", "Vercel"],
    periode: "2026",
    restreint: true,
    demo: "https://node-site-two.vercel.app",
  },
  {
    id: "picasso",
    nom: "maurice-picasso-2026",
    famille: "Applications web",
    resume:
      "Compte à rebours du Nouvel An 2026, écrit en HTML, CSS et JavaScript, publié comme site statique.",
    pile: ["HTML", "CSS", "JavaScript", "Site statique"],
    periode: "2025 — 2026",
    restreint: true,
  },
  {
    id: "netarchive",
    nom: "NetArchive",
    famille: "Ce site",
    resume:
      "Le présent site : archive technique en React et TypeScript, construite avec Vite et Tailwind, servie sous une politique de sécurité de contenu stricte et sans dépendance externe à l'exécution.",
    pile: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    periode: "2026",
    restreint: true,
  },
];
