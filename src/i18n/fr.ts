export const fr = {
  meta: {
    // Le mot-clé avant la marque : c'est ce que Google lit en premier. Moins de 160 caractères pour la description.
    title: "Caméras de surveillance et alarmes à Boufarik, Blida | Yacine Dahua",
    description:
      "Vente, installation et réparation de caméras de surveillance, alarmes et visiophones Dahua et Hikvision à Boufarik (Blida). Appel au 0771 026 917 ou WhatsApp.",
    ogLocale: "fr_DZ",
  },
  nav: {
    services: "Prestations",
    products: "Produits",
    works: "Réalisations",
    contact: "Magasin et contact",
    label: "Navigation principale",
    menu: "Ouvrir le menu",
    menuTitle: "Menu",
    close: "Fermer",
    home: "Yacine Dahua, accueil",
    skip: "Aller au contenu",
  },
  language: {
    label: "العربية",
    href: "/ar",
    lang: "ar",
  },
  cta: {
    call: "Appeler",
    whatsapp: "Écrire sur WhatsApp",
    whatsappShort: "WhatsApp",
    whatsappMessage: "Bonjour, je vous contacte depuis votre site.",
    alt: "Ou au",
    newTab: "(nouvel onglet)",
  },
  hero: {
    seal: "Agréé par l'État",
    title: "Caméras de surveillance et alarmes",
    lead: "Vente, installation et réparation de matériel Dahua et Hikvision. On pose vos caméras, et vous les regardez en direct sur votre téléphone.",
    monitorLabel: "Le magasin et des installations réalisées, présentés comme sur un écran de surveillance",
    channels: ["Magasin", "Écran de contrôle", "Coffret mural", "Caméra 5MP"],
  },
  services: {
    title: "Nos prestations",
    lead: "Du conseil à la pose, puis le suivi : on s'occupe de tout le système.",
    featured: {
      title: "Caméras de surveillance",
      text: "Dômes et bullets pour l'intérieur et l'extérieur, avec vision de nuit. Les images sont enregistrées sur place et visibles à distance avec l'application DMSS.",
      points: [
        "Pose des caméras et câblage",
        "Réglage de l'enregistreur",
        "Accès sur téléphone et PC",
      ],
      imageAlt: "Installation Yacine Dahua : armoire réseau, routeur 4G et écran de contrôle des caméras",
    },
    items: [
      {
        id: "alarm" as const,
        title: "Alarmes anti-vol",
        text: "Centrale, détecteurs de mouvement et sirène, pour la maison comme pour le commerce.",
      },
      {
        id: "intercom" as const,
        title: "Visiophones",
        text: "Un écran à l'intérieur et une platine avec caméra à l'entrée : vous voyez qui sonne avant d'ouvrir.",
      },
      {
        id: "access" as const,
        title: "Digicode et contrôle d'accès",
        text: "Clavier à code ou badge et serrure électrique, pour choisir qui peut entrer.",
      },
      {
        id: "repair" as const,
        title: "Réparation de XVR",
        text: "Votre enregistreur ne démarre plus ou n'affiche plus les caméras ? Apportez-le au magasin pour un diagnostic.",
      },
    ],
  },
  process: {
    title: "Comment se passe une installation",
    steps: [
      {
        title: "Vous nous contactez",
        text: "Par téléphone, sur WhatsApp ou directement au magasin.",
      },
      {
        title: "On définit l'installation",
        text: "Nombre de caméras, emplacements, durée d'enregistrement : on choisit le matériel avec vous.",
      },
      {
        title: "On installe",
        text: "Pose des caméras, câblage, réglage de l'enregistreur et de l'application sur votre téléphone.",
      },
      {
        title: "On reste joignable",
        text: "Support et suivi après la vente, par téléphone ou au magasin.",
      },
    ],
  },
  products: {
    title: "Du matériel en magasin",
    lead: "Dahua et Hikvision. Demandez le prix et la disponibilité sur WhatsApp.",
    askPrice: "Demander le prix",
    askPriceMessage: "Bonjour, je voudrais le prix et la disponibilité de : ",
    items: [
      {
        id: "kit" as const,
        name: "Kit XVR Dahua 4 canaux 5MP",
        text: "Le kit complet pour équiper une maison ou un petit commerce.",
        specs: [
          "4 caméras Dahua 5MP",
          "Enregistreur XVR 4 canaux",
          "Vision de nuit infrarouge",
          "Étanche IP67",
          "Accès à distance sur mobile et PC (DMSS)",
          "Compression H.265+",
        ],
        imageAlt: "Kit Dahua : quatre caméras bullet et un enregistreur XVR 4 canaux",
      },
      {
        id: "bullet" as const,
        name: "Caméra bullet Dahua Smart Dual Light 5MP",
        text: "",
        specs: ["5MP réels, format 16:9", "Micro intégré", "Éclairage infrarouge et LED", "Étanche IP67"],
        imageAlt: "Boîte de la caméra bullet Dahua Smart Dual Light 5MP",
      },
      {
        id: "dome" as const,
        name: "Caméra dôme Dahua Smart Dual Light",
        text: "",
        specs: ["HDCVI avec micro intégré", "Éclairage infrarouge et LED", "Étanche IP67"],
        imageAlt: "Boîte de la caméra dôme Dahua Smart Dual Light",
      },
      {
        id: "intercom" as const,
        name: "Kit visiophone Dahua",
        text: "",
        specs: ["Écran intérieur", "Platine de rue avec caméra", "Installation 4 fils"],
        imageAlt: "Kit visiophone Dahua : écran intérieur et platine de rue",
      },
    ],
  },
  works: {
    title: "Installations réalisées",
    lead: "Sur ces chantiers, l'enregistreur est rangé dans un coffret fermé à clé et les caméras s'affichent sur un écran de contrôle.",
    enlarge: "Agrandir la photo :",
    items: [
      { id: "control" as const, caption: "Écran de contrôle, 4 caméras en direct" },
      { id: "cabinet" as const, caption: "Armoire réseau, routeur 4G et écran multi-caméras" },
      { id: "wall" as const, caption: "Coffret mural fermé à clé pour l'enregistreur" },
      { id: "power" as const, caption: "Coffret mural et son alimentation" },
    ],
  },
  contact: {
    title: "Passez au magasin",
    lead: "Venez voir le matériel à Boufarik, ou appelez-nous pour préparer votre installation.",
    address: "Adresse",
    phone: "Téléphone",
    email: "Email",
    follow: "Suivez-nous",
    directions: "Itinéraire sur Google Maps",
    storeAlt: "Façade du magasin Yacine Dahua à Boufarik",
  },
  footer: {
    tagline: "Vente, installation et réparation de caméras de surveillance et d'alarmes à Boufarik.",
    rights: "Tous droits réservés.",
  },
};

export type Dictionary = typeof fr;
