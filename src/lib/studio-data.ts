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
      "Contenus visuels",
      "Supports digitaux",
      "Présentations professionnelles",
      "Magazines numériques",
      "Brochures PDF interactives",
      "Catalogues numériques",
      "Rapports mis en page",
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
  "Sites web",
  "E-commerce",
];

export const projects = [
  {
    id: "un-jour-unique",
    title: "Un jour unique",
    category: "Invitations numériques",
    image: wedding.url,
    description:
      "Un concept d'invitation de mariage numérique, pensé comme le premier chapitre d'une belle histoire.",
    demo: true,
    details: [
      "Direction artistique florale",
      "Invitation numérique personnalisée",
      "Site de mariage et confirmation de présence",
    ],
  },
  {
    id: "instants-precieux",
    title: "Instants précieux",
    category: "Albums numériques",
    image: album.url,
    description:
      "Un concept d'album digital qui donne toute leur place aux émotions et aux souvenirs.",
    demo: true,
    details: [
      "Sélection et mise en page des photos",
      "Galerie numérique",
      "Univers graphique du mariage",
    ],
  },
  {
    id: "empreinte",
    title: "Une empreinte singulière",
    category: "Logos et branding",
    image: branding.url,
    description:
      "Une exploration d'identité visuelle mêlant sobriété, caractère et finesse.",
    demo: true,
    details: [
      "Recherche de logo et symbole",
      "Palette et typographies",
      "Cartes et supports de marque",
    ],
  },
  {
    id: "celebration",
    title: "L'art de célébrer",
    category: "Affiches et graphisme",
    image: branding.url,
    description: "Un concept graphique pour des supports événementiels harmonieux et percutants.",
    demo: true,
    details: ["Direction graphique", "Composition d'affiche", "Déclinaisons événementielles"],
  },
  {
    id: "presence-locale",
    title: "Votre commerce en ligne",
    category: "Sites web",
    image: studio.url,
    description:
      "Un concept de site vitrine pour aider une petite entreprise à présenter son activité avec confiance.",
    demo: true,
    details: [
      "Présentation claire de l'activité",
      "Design mobile et ordinateur",
      "Bouton de contact et demande de devis",
    ],
  },
  {
    id: "boutique-elegance",
    title: "Boutique Élégance",
    category: "E-commerce",
    image: studio.url,
    description:
      "Un concept de boutique en ligne pour présenter des produits, recevoir des commandes et vendre plus facilement.",
    demo: true,
    details: [
      "Catalogue produits et fiches détaillées",
      "Panier et gestion des commandes",
      "Commande via WhatsApp et paiement selon le besoin",
    ],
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
