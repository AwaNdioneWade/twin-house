export const studioImage = {
  url: "https://id-preview--3da517ab-58a7-4782-9935-b809efa392e7.lovable.app/__l5e/assets-v1/1442e143-c17e-45fc-9862-c498478ab0e8/studio.jpg",
};
export const weddingImage = {
  url: "https://id-preview--3da517ab-58a7-4782-9935-b809efa392e7.lovable.app/__l5e/assets-v1/04e58b56-e3bf-4a54-8aa8-168c8b756685/wedding.jpg",
};
const wedding = weddingImage;
const album = {
  url: "https://id-preview--3da517ab-58a7-4782-9935-b809efa392e7.lovable.app/__l5e/assets-v1/0fc65e69-4f50-4566-90a9-85538b1e5ac2/album.jpg",
};
const branding = {
  url: "https://id-preview--3da517ab-58a7-4782-9935-b809efa392e7.lovable.app/__l5e/assets-v1/75fc97b6-a6d9-483d-8e03-cebd4e6a63c2/branding.jpg",
};
const studio = studioImage;

// Réalisations (assets locaux)
import afficheOuli1 from "@/assets/realisations/affiche_ouli_pizza.PNG?url";
import afficheOuli2 from "@/assets/realisations/affiche_ouli_pizza_2.PNG?url";
import afficheOuli3 from "@/assets/realisations/affiche_ouli_pizza_3.PNG?url";
import afficheOuli4 from "@/assets/realisations/affiche_ouli_pizza_4.PNG?url";
import logoOuli from "@/assets/realisations/logo_ouli_pizza.PNG?url";
import logoRena from "@/assets/realisations/logo-RENA.png?url";
import logoRenaDoree from "@/assets/realisations/logorena-doree.png?url";
import logoLema from "@/assets/realisations/logo-lema-hair.png?url";
import logoMbaag from "@/assets/realisations/logo-boutique-mbaag.png?url";
import logoEdu from "@/assets/realisations/logo-edu-school.png?url";
import logoNdeya from "@/assets/realisations/logo-ndeya-traiteur.png?url";
import carteVisite from "@/assets/realisations/carte_visite.png?url";
import carteVisite2Recto from "@/assets/realisations/carte-visiste2-recto.png?url";
import carteVisite2Verso from "@/assets/realisations/carte-visiste2-verso.png?url";
import etiquetteLema from "@/assets/realisations/etiquette-lema-hair.png?url";
import cadeauAnniv from "@/assets/realisations/cadeau_numérique_joyeux_anniversaire_mon_amour.mp4?url";
import carnetScolaire from "@/assets/realisations/carnet_scolaire.MOV?url";
import invitationMariage1 from "@/assets/realisations/Invitation-mariage_papa_maman_partie1.mp4?url";
import invitationMariage2 from "@/assets/realisations/Invitation-mariage_papa_maman_partie2.mp4?url";
import maisonMereMenage from "@/assets/realisations/maison_mere_menage.mp4?url";
import carteRemerciement from "@/assets/realisations/CarteDeRemerciement _maman.pdf?url";
import visuelMariage from "@/assets/realisations/Visuel_mariage_maman.pdf?url";

export type ProjectMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; alt: string; poster?: string }
  | { kind: "pdf"; src: string; alt: string; label?: string };

export const services = [
  {
    slug: "invitations",
    title: "Invitations numériques",
    subtitle: "Vos grands moments commencent ici.",
    description:
      "Bien plus qu'un faire-part : une expérience digitale à votre image, à partager avec ceux qui comptent.",
    image: wedding.url,
    items: [
      "Invitations de mariage",
      "Sites de mariage personnalisés",
      "Faire-part interactifs",
      "Anniversaires, baptêmes et cérémonies",
      "Invitations professionnelles",
      "Cartes de remerciement",
      "Confirmation de présence (RSVP)",
      "Programmes de cérémonie",
    ],
  },
  {
    slug: "albums",
    title: "Albums & souvenirs",
    subtitle: "Les instants passent. Les souvenirs restent.",
    description:
      "Des albums et des galeries soignés pour raconter votre histoire, conserver vos émotions et les partager.",
    image: album.url,
    items: [
      "Albums photos numériques",
      "Albums de mariage",
      "Galeries photos privées",
      "Livres souvenirs",
      "Albums de naissance et d'anniversaire",
      "Galeries événementielles",
      "Pages souvenirs personnalisées",
    ],
  },
  {
    slug: "branding",
    title: "Identité visuelle & branding",
    subtitle: "Une identité qui vous ressemble.",
    description:
      "Du premier logo à un univers de marque cohérent, nous donnons à votre entreprise une image reconnaissable.",
    image: branding.url,
    items: [
      "Création et refonte de logos",
      "Identités visuelles",
      "Chartes graphiques",
      "Palettes de couleurs",
      "Sélection de typographies",
      "Cartes de visite",
      "Signatures professionnelles",
      "Déclinaisons de marque",
    ],
  },
  {
    slug: "graphisme",
    title: "Graphisme & communication",
    subtitle: "Des idées qui se voient.",
    description:
      "Des supports expressifs, lisibles et cohérents pour faire rayonner vos messages, sur papier comme à l'écran.",
    image: branding.url,
    items: [
      "Affiches publicitaires et événementielles",
      "Flyers et dépliants",
      "Brochures et catalogues",
      "Cartes d'invitation",
      "Menus de restaurant",
      "Bannières publicitaires",
      "Visuels Instagram et Facebook",
      "Stories et couvertures",
      "Supports promotionnels",
      "Packaging et étiquettes",
    ],
  },
  {
    slug: "web",
    title: "Développement web",
    subtitle: "Votre vision prend vie en ligne.",
    description:
      "Sites vitrines, boutiques e-commerce et expériences événementielles : nous créons des sites utiles, élégants et adaptés à votre activité.",
    image: studio.url,
    items: [
      "Sites vitrines et institutionnels",
      "Sites e-commerce",
      "Sites événementiels et de mariage",
      "Landing pages",
      "Portfolios professionnels",
      "Catalogues interactifs",
      "Cartes de visite numériques",
      "Formulaires en ligne",
      "Solutions personnalisées",
      "Refonte et maintenance",
    ],
    solutions: [
      {
        name: "Sites vitrines",
        description:
          "Pour les entreprises, entrepreneurs, indépendants et prestataires qui souhaitent présenter leur activité avec professionnalisme.",
        examples: [
          "Site de présentation d'entreprise",
          "Site professionnel",
          "Site pour restaurant",
          "Site pour salon de beauté",
          "Site pour hôtel ou établissement",
          "Site pour artisan ou prestataire",
          "Portfolio professionnel",
        ],
      },
      {
        name: "Sites e-commerce",
        description:
          "Pour les commerçants qui souhaitent vendre leurs produits en ligne avec une expérience simple et rassurante.",
        examples: [
          "Boutiques de vêtements",
          "Boutiques de chaussures",
          "Cosmétiques et parfumerie",
          "Accessoires et bijoux",
          "Produits alimentaires",
          "Boutiques généralistes",
          "Autres commerces",
        ],
        features: [
          "Catalogue de produits",
          "Photos et descriptions",
          "Prix et disponibilités",
          "Panier d'achat",
          "Gestion des commandes",
          "Contact et commandes via WhatsApp",
          "Solutions de paiement selon les besoins du client",
        ],
      },
      {
        name: "Sites & expériences événementiels",
        description:
          "Pour partager un moment important avec élégance et offrir à vos proches une expérience mémorable.",
        examples: [
          "Sites de mariage",
          "Invitations numériques",
          "Sites d'événements",
          "Albums numériques",
          "Galeries photos personnalisées",
        ],
      },
    ],
  },
  {
    slug: "edition",
    title: "Communication digitale & édition",
    subtitle: "Des contenus qui font la différence.",
    description:
      "Nous transformons vos contenus en documents et créations numériques clairs, convaincants et agréables à parcourir.",
    image: album.url,
    items: [
      "CV professionnels et modernes",
      "Lettres de motivation et dossiers",
      "Présentations professionnelles",
      "Magazines numériques",
      "Brochures PDF interactives",
      "Catalogues numériques",
      "Rapports et documents mis en page",
      "Carnets et supports imprimables",
      "Templates de communication",
    ],
  },
];

export const categories = [
  "Tout voir",
  "Invitations numériques",
  "Albums numériques",
  "Logos et branding",
  "Affiches et graphisme",
  "Sites vitrines",
  "Boutiques e-commerce",
  "Supports imprimés",
  "Édition & documents",
];

export const projects = [
  {
    id: "hello-center",
    title: "Hello Center",
    category: "Sites vitrines",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Hello Center — projet web TWIN HOUSE" },
    description:
      "Fiche projet web (emplacement) : présence en ligne claire pour présenter l'activité et faciliter la prise de contact. Captures et détails à compléter.",
    demo: false,
    placeholder: true,
    featured: true,
    objectives: ["Présenter l'activité en ligne", "Faciliter la prise de contact"],
    details: [
      "Site vitrine orienté présentation de l'activité",
      "Parcours clair vers la prise de contact",
      "Mise en page responsive (mobile et ordinateur)",
    ],
    media: [{ kind: "image" as const, src: studio.url, alt: "Aperçu Hello Center (à remplacer)" }],
    note: "Emplacement prévu — ajouter les captures d'écran réelles et les fonctionnalités finalisées.",
  },
  {
    id: "maison-mere-menage-site",
    title: "Maison Mère Ménage",
    category: "Sites vitrines",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Maison Mère Ménage — emplacement projet web" },
    description:
      "Fiche projet web (emplacement) : présentation du service, objectifs et captures d'écran à compléter.",
    demo: false,
    placeholder: true,
    featured: true,
    objectives: ["Présenter le service de ménage", "Faciliter les demandes de contact/devis"],
    details: [
      "Structure de site vitrine (services, présentation, contact)",
      "Appel à l'action clair pour demander un devis",
      "Affichage responsive mobile et ordinateur",
    ],
    media: [{ kind: "image" as const, src: studio.url, alt: "Aperçu Maison Mère Ménage (à remplacer)" }],
    note: "Emplacement prévu — ajouter les captures d'écran réelles et les fonctionnalités finalisées.",
  },
  {
    id: "projet-ecommerce",
    title: "Projet e-commerce",
    category: "Boutiques e-commerce",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Projet e-commerce — TWIN HOUSE" },
    description:
      "Fiche projet e-commerce (emplacement) : mise en avant des produits et parcours simple pour commander en ligne. Captures et détails à compléter.",
    demo: false,
    placeholder: true,
    featured: true,
    objectives: ["Vendre les produits en ligne", "Simplifier la commande pour les clients"],
    details: [
      "Catalogue produits avec visuels et descriptions",
      "Parcours de commande simplifié",
      "Contact / commande via WhatsApp selon le besoin",
    ],
    media: [{ kind: "image" as const, src: studio.url, alt: "Aperçu projet e-commerce (à remplacer)" }],
    note: "Emplacement prévu — ajouter les captures d'écran réelles et les fonctionnalités finalisées.",
  },
  {
    id: "invitation-mariage-video",
    featured: true,
    title: "Invitation de mariage",
    category: "Invitations numériques",
    image: wedding.url,
    cover: {
      kind: "video" as const,
      src: invitationMariage1,
      alt: "Invitation de mariage animée (partie 1)",
    },
    description:
      "Invitation de mariage numérique en vidéo, pensée pour annoncer le jour J avec élégance et émotion.",
    demo: false,
    mockup: "phone" as const,
    objectives: ["Annoncer le mariage avec émotion", "Offrir un format élégant et facile à partager"],
    details: [
      "Invitation vidéo personnalisée (2 parties)",
      "Direction artistique et mise en scène du message",
      "Format prêt à partager sur mobile et WhatsApp",
    ],
    media: [
      { kind: "video" as const, src: invitationMariage1, alt: "Invitation de mariage — partie 1" },
      { kind: "video" as const, src: invitationMariage2, alt: "Invitation de mariage — partie 2" },
    ],
  },
  {
    id: "carte-remerciement-mariage",
    featured: true,
    title: "Carte de remerciement",
    category: "Invitations numériques",
    image: wedding.url,
    cover: {
      kind: "pdf" as const,
      src: carteRemerciement,
      alt: "Carte de remerciement mariage",
      label: "Ouvrir la carte (PDF)",
    },
    description:
      "Carte de remerciement sobre et chaleureuse, pour prolonger l'émotion après la célébration.",
    demo: false,
    details: [
      "Mise en page élégante",
      "Message personnalisé",
      "Prête pour impression ou partage numérique",
    ],
    media: [
      {
        kind: "pdf" as const,
        src: carteRemerciement,
        alt: "Carte de remerciement",
        label: "Voir la carte de remerciement (PDF)",
      },
      {
        kind: "pdf" as const,
        src: visuelMariage,
        alt: "Visuel mariage",
        label: "Voir le visuel mariage (PDF)",
      },
    ],
  },
  {
    id: "cadeau-anniversaire-video",
    title: "Cadeau d'anniversaire numérique",
    category: "Invitations numériques",
    image: album.url,
    cover: {
      kind: "video" as const,
      src: cadeauAnniv,
      alt: "Cadeau numérique joyeux anniversaire",
    },
    description:
      "Une attention vidéo personnalisée pour souhaiter un joyeux anniversaire de façon mémorable.",
    demo: false,
    mockup: "phone" as const,
    objectives: ["Créer une surprise personnalisée", "Offrir un souvenir numérique partageable"],
    details: [
      "Montage vidéo personnalisé",
      "Message émotionnel sur-mesure",
      "Format facile à partager",
    ],
    media: [
      { kind: "video" as const, src: cadeauAnniv, alt: "Cadeau numérique joyeux anniversaire" },
    ],
  },
  {
    id: "album-mariage-demo",
    title: "Album de mariage (concept)",
    category: "Albums numériques",
    image: wedding.url,
    cover: { kind: "image" as const, src: wedding.url, alt: "Concept d'album de mariage numérique" },
    description:
      "Concept de démonstration : un album numérique élégant pour revivre et partager les souvenirs de mariage.",
    demo: true,
    mockup: "phone" as const,
    objectives: ["Raconter l'histoire du mariage", "Partager les souvenirs facilement"],
    details: ["Galerie photo soignée", "Navigation mobile immersive", "Partage privé avec les proches"],
    media: [{ kind: "image" as const, src: wedding.url, alt: "Concept d'album de mariage numérique" }],
    note: "Concept de démonstration — exemple visuel, non présenté comme un projet client.",
  },
  {
    id: "identite-ouli-pizza",
    title: "Ouli Pizza",
    category: "Logos et branding",
    image: logoOuli,
    cover: { kind: "image" as const, src: logoOuli, alt: "Logo Ouli Pizza" },
    description:
      "Identité gourmande et colorée pour une marque food : un logo reconnaissable et des visuels qui donnent envie.",
    demo: false,
    details: [
      "Création du logo",
      "Univers visuel appétissant",
      "Déclinaisons pour la communication",
    ],
    media: [
      { kind: "image" as const, src: logoOuli, alt: "Logo Ouli Pizza" },
      { kind: "image" as const, src: afficheOuli1, alt: "Affiche Ouli Pizza 1" },
      { kind: "image" as const, src: afficheOuli2, alt: "Affiche Ouli Pizza 2" },
      { kind: "image" as const, src: afficheOuli3, alt: "Affiche Ouli Pizza 3" },
      { kind: "image" as const, src: afficheOuli4, alt: "Affiche Ouli Pizza 4" },
    ],
  },
  {
    id: "identite-rena",
    title: "RENA",
    category: "Logos et branding",
    image: logoRena,
    cover: { kind: "image" as const, src: logoRena, alt: "Logo RENA" },
    description: "Logo et variation dorée pour une identité sobre, élégante et polyvalente.",
    demo: false,
    details: ["Création du logo", "Déclinaison dorée", "Usage multi-supports"],
    media: [
      { kind: "image" as const, src: logoRena, alt: "Logo RENA" },
      { kind: "image" as const, src: logoRenaDoree, alt: "Logo RENA déclinaison dorée" },
    ],
  },
  {
    id: "identite-lema-hair",
    title: "Lema Hair",
    category: "Logos et branding",
    image: logoLema,
    cover: { kind: "image" as const, src: logoLema, alt: "Logo Lema Hair" },
    description:
      "Identité de marque beauté avec son logo et une étiquette produit, pour une image soignée jusqu'au détail.",
    demo: false,
    details: ["Logo de marque", "Étiquette produit", "Univers beauté cohérent"],
    media: [
      { kind: "image" as const, src: logoLema, alt: "Logo Lema Hair" },
      { kind: "image" as const, src: etiquetteLema, alt: "Étiquette Lema Hair" },
    ],
  },
  {
    id: "etiquette-lema-hair",
    title: "Étiquette Lema Hair",
    category: "Supports imprimés",
    image: etiquetteLema,
    cover: { kind: "image" as const, src: etiquetteLema, alt: "Étiquette Lema Hair" },
    description:
      "Étiquette produit soignée pour la marque Lema Hair, pensée pour valoriser le produit et renforcer l'identité visuelle.",
    demo: false,
    featured: true,
    details: ["Design d'étiquette produit", "Cohérence avec l'identité de marque", "Prête pour impression"],
    media: [{ kind: "image" as const, src: etiquetteLema, alt: "Étiquette Lema Hair" }],
  },
  {
    id: "identite-boutique-mbaag",
    title: "Boutique Mbaag",
    category: "Logos et branding",
    image: logoMbaag,
    cover: { kind: "image" as const, src: logoMbaag, alt: "Logo Boutique Mbaag" },
    description:
      "Logo pour une boutique, conçu pour être clair, mémorable et facile à décliner sur les supports du quotidien.",
    demo: false,
    details: ["Création du logo", "Style adapté au commerce", "Prêt pour enseigne et réseaux"],
    media: [{ kind: "image" as const, src: logoMbaag, alt: "Logo Boutique Mbaag" }],
  },
  {
    id: "identite-ndeya-traiteur",
    featured: true,
    title: "Ndeya Traiteur",
    category: "Logos et branding",
    image: logoNdeya,
    cover: { kind: "image" as const, src: logoNdeya, alt: "Logo Ndeya Traiteur" },
    description:
      "Identité chaleureuse pour un service traiteur, qui inspire confiance et gourmandise.",
    demo: false,
    details: ["Logo de marque", "Univers culinaire", "Déclinaison supports de communication"],
    media: [{ kind: "image" as const, src: logoNdeya, alt: "Logo Ndeya Traiteur" }],
  },
  {
    id: "identite-edu-school",
    title: "Edu School",
    category: "Logos et branding",
    image: logoEdu,
    cover: { kind: "image" as const, src: logoEdu, alt: "Logo Edu School" },
    description: "Logo éducatif clair et rassurant, pensé pour une structure scolaire.",
    demo: false,
    details: [
      "Logo institutionnel",
      "Ton pédagogique et fiable",
      "Utilisable sur documents et signalétique",
    ],
    media: [{ kind: "image" as const, src: logoEdu, alt: "Logo Edu School" }],
  },
  {
    id: "affiches-ouli-pizza",
    featured: true,
    title: "Campagne visuelle Ouli Pizza",
    category: "Affiches et graphisme",
    image: afficheOuli1,
    cover: { kind: "image" as const, src: afficheOuli1, alt: "Affiche Ouli Pizza" },
    description:
      "Série d'affiches promotionnelles pour mettre en appétit et faire connaître l'offre.",
    demo: false,
    details: [
      "Direction artistique food",
      "Série de visuels cohérents",
      "Formats prêts pour les réseaux sociaux",
    ],
    media: [
      { kind: "image" as const, src: afficheOuli1, alt: "Affiche Ouli Pizza 1" },
      { kind: "image" as const, src: afficheOuli2, alt: "Affiche Ouli Pizza 2" },
      { kind: "image" as const, src: afficheOuli3, alt: "Affiche Ouli Pizza 3" },
      { kind: "image" as const, src: afficheOuli4, alt: "Affiche Ouli Pizza 4" },
    ],
  },
  {
    id: "cartes-de-visite",
    title: "Cartes de visite",
    category: "Supports imprimés",
    image: carteVisite2Recto,
    cover: { kind: "image" as const, src: carteVisite2Recto, alt: "Carte de visite (recto)" },
    description:
      "Cartes de visite professionnelles, recto-verso, pour laisser une impression nette et mémorable.",
    demo: false,
    details: [
      "Design recto / verso",
      "Hiérarchie claire des informations",
      "Prêtes pour l'impression",
    ],
    media: [
      { kind: "image" as const, src: carteVisite2Recto, alt: "Carte de visite — recto" },
      { kind: "image" as const, src: carteVisite2Verso, alt: "Carte de visite — verso" },
      { kind: "image" as const, src: carteVisite, alt: "Carte de visite — autre version" },
    ],
  },
  {
    id: "carnet-scolaire",
    title: "Carnet scolaire",
    category: "Édition & documents",
    image: logoEdu,
    cover: { kind: "video" as const, src: carnetScolaire, alt: "Aperçu du carnet scolaire" },
    description:
      "Mise en page d'un carnet scolaire pratique et lisible, pensé pour le quotidien des élèves.",
    demo: false,
    details: [
      "Mise en page structurée",
      "Présentation vidéo du rendu",
      "Document prêt à l'impression",
    ],
    media: [{ kind: "video" as const, src: carnetScolaire, alt: "Aperçu du carnet scolaire" }],
  },
  {
    id: "presentation-maison-mere-menage",
    title: "Présentation Maison Mère Ménage",
    category: "Édition & documents",
    image: studio.url,
    cover: {
      kind: "video" as const,
      src: maisonMereMenage,
      alt: "Présentation Maison Mère Ménage",
    },
    description:
      "Support de présentation vidéo pour valoriser une activité de services avec clarté.",
    demo: false,
    featured: true,
    details: ["Présentation de l'activité", "Message clair et professionnel", "Format partageable"],
    media: [
      { kind: "video" as const, src: maisonMereMenage, alt: "Présentation Maison Mère Ménage" },
    ],
  },
  {
    id: "site-vitrine-restaurant",
    title: "Restaurant — site vitrine",
    category: "Sites vitrines",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Concept site vitrine restaurant" },
    description:
      "Concept de site vitrine pour un restaurant : menu, photos, infos pratiques et contact rapide.",
    demo: true,
    details: ["Présentation du lieu et du menu", "Appel à l'action WhatsApp / réservation", "Adapté mobile"],
    media: [{ kind: "image" as const, src: studio.url, alt: "Concept site vitrine restaurant" }],
  },
  {
    id: "boutique-mode",
    title: "Boutique mode",
    category: "Boutiques e-commerce",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Concept boutique e-commerce mode" },
    description:
      "Concept de boutique en ligne pour vêtements : collections, fiches produits et commande simple.",
    demo: true,
    details: ["Catalogue vêtements & tailles", "Panier et gestion des commandes", "Commande via WhatsApp"],
    media: [{ kind: "image" as const, src: studio.url, alt: "Concept boutique mode" }],
  },
  {
    id: "boutique-cosmetiques",
    title: "Cosmétiques & beauté",
    category: "Boutiques e-commerce",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Concept boutique e-commerce cosmétiques" },
    description:
      "Concept de boutique en ligne pour cosmétiques : mise en valeur des produits et achat rassurant.",
    demo: true,
    details: ["Fiches produits avec photos", "Prix et disponibilités", "Contact / commande WhatsApp"],
    media: [{ kind: "image" as const, src: studio.url, alt: "Concept boutique cosmétiques" }],
  },
  {
    id: "boutique-alimentaire",
    title: "Commerce alimentaire",
    category: "Boutiques e-commerce",
    image: studio.url,
    cover: { kind: "image" as const, src: studio.url, alt: "Concept boutique e-commerce alimentaire" },
    description:
      "Concept de boutique en ligne pour produits alimentaires : catalogue clair et commandes faciles.",
    demo: true,
    details: ["Catalogue produits alimentaires", "Prix et disponibilités", "Commande rapide via WhatsApp"],
    media: [{ kind: "image" as const, src: studio.url, alt: "Concept boutique alimentaire" }],
  },
];

export const offers = [
  {
    name: "Wedding Experience",
    description: "Pour faire de votre mariage une expérience inoubliable.",
    items: ["Invitation numérique", "Site de mariage", "Album numérique"],
  },
  {
    name: "Brand Identity",
    description: "Pour poser les fondations de votre marque.",
    items: ["Création de logo", "Identité visuelle", "Supports de marque"],
  },
  {
    name: "Business Starter",
    description: "Pour lancer votre activité avec une image cohérente.",
    items: ["Identité visuelle", "Supports de communication", "Site vitrine"],
  },
  {
    name: "Event Design",
    description: "Pour donner une signature à votre événement.",
    items: ["Affiche événementielle", "Invitation", "Supports événementiels"],
  },
  {
    name: "Digital Presence",
    description: "Pour affirmer votre présence en ligne.",
    items: ["Site web", "Visuels de communication", "Catalogue numérique"],
  },
];

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — TWIN HOUSE` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — TWIN HOUSE` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
