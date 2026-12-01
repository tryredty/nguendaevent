export type PrestationServiceItem = {
  title: string;
  description: string;
  highlights?: string[];
};

export type PrestationRealisation = {
  id: string;
  title: string;
  caption: string;
  image: string;
  mediaType?: "image" | "video";
};

export type EventPhoto = {
  image: string;
  caption: string;
};

export type DecorationEventCategory = {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  icon: "rings" | "cake" | "cross" | "heart" | "briefcase";
  quoteEventParam: string;
  intro: string;
  possibilities: string[];
  gallery: EventPhoto[];
};

export type PrestationCategory = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  heroAccent: string;
  heroImage: string;
  summary: string;
  description: string;
  quoteServiceParam: string;
  quotePrestationParam: string;
  quoteEventParam: string;
  points: string[];
  servicesProposed: PrestationServiceItem[];
  realisations: PrestationRealisation[];
  mediaCategoryMatchers: string[];
};

export type MainActivityCard = {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  image: string;
  href: string;
};

/**
 * Les 4 activités principales de Nguenda Event
 * Affichées sur la page d'accueil et sur la page /prestations
 */
export const MAIN_ACTIVITIES: MainActivityCard[] = [
  {
    id: "decoration-personnalisee",
    number: "01",
    title: "Décoration personnalisée",
    shortDesc:
      "Décors sur mesure pour mariages, anniversaires, baptêmes et réceptions.",
    image: "/images/realisation_arche_papillons.jpg",
    href: "/prestations/decoration-personnalisee",
  },
  {
    id: "location-materiel",
    number: "02",
    title: "Location de matériel",
    shortDesc:
      "Tables, chaises, vaisselle, nappes, arches et accessoires à la carte.",
    image: "/images/table_ronde_bois.jpg",
    href: "/catalogue",
  },
  {
    id: "service-en-salle",
    number: "03",
    title: "Service en salle",
    shortDesc:
      "Dressage des tables, accueil des invités, service à table et buffets.",
    image: "/images/photo3.jpg",
    href: "/prestations/service-en-salle",
  },
  {
    id: "service-traiteur",
    number: "04",
    title: "Service traiteur",
    shortDesc:
      "Buffets chauds et froids, cocktails dînatoires et menus savoureux.",
    image: "/images/traiteur_buffet.jpg",
    href: "/prestations/service-traiteur",
  },
];

/**
 * Les 5 types d'événements présentés sur la page unique « Décoration personnalisée »
 */
export const DECORATION_EVENT_TYPES: DecorationEventCategory[] = [
  {
    id: "mariage",
    title: "Mariage",
    shortDesc: "Table d'honneur, cérémonie, arches florales et art de la table.",
    image: "/images/photo3.jpg",
    icon: "rings",
    quoteEventParam: "Mariage",
    intro: "Nous habillons votre mariage, de la cérémonie à la salle : un décor cohérent, élégant et adapté à votre thème.",
    possibilities: [
      "Décoration de salle",
      "Coin des mariés",
      "Décoration des tables",
      "Compositions florales",
      "Arche de cérémonie",
      "Coin photo",
      "Panneau de bienvenue",
      "Plan de table",
    ],
    gallery: [
      { image: "/images/photo3.jpg", caption: "Table de réception dressée, nappage blanc et compositions blanches" },
      { image: "/images/realisation_centre_table_floral.jpg", caption: "Centre de table fleuri et dressage des verres" },
      { image: "/images/realisation_arche_papillons.jpg", caption: "Arche pastel pour une cérémonie" },
      { image: "/images/realisation_arche_fuchsia2.jpg", caption: "Arche et compositions florales pour la réception" },
    ],
  },
  {
    id: "anniversaire",
    title: "Anniversaire",
    shortDesc: "Arches organiques, décors thématiques, néons LED et Candy Bar.",
    image: "/images/realisation_anniversaire_1an_rose.jpg",
    icon: "cake",
    quoteEventParam: "Anniversaire",
    intro: "Un univers à votre image : arche, fond photo, couleurs et détails qui marquent l’âge et le thème de la fête.",
    possibilities: [
      "Arche de ballons",
      "Fond photo",
      "Chiffre ou néon",
      "Décoration des tables",
      "Candy bar",
      "Coin photo",
    ],
    gallery: [
      { image: "/images/realisation_anniversaire_1an_rose.jpg", caption: "Anniversaire 1 an, arche rose, fuchsia et dorée" },
      { image: "/images/realisation_anniversaire_1an_sauge.jpg", caption: "Anniversaire 1 an, vert sauge et caramel" },
      { image: "/images/realisation_arche_fuchsia.jpg", caption: "Arche fuchsia et mur floral" },
      { image: "/images/photo_galerie5.jpg", caption: "Anniversaire 1 an — décor Joram Alexandre is One" },
    ],
  },
  {
    id: "bapteme",
    title: "Baptême",
    shortDesc: "Ambiances douces et lumineuses, panneaux personnalisés et coin photo.",
    image: "/images/photo_galerie3.jpg",
    icon: "cross",
    quoteEventParam: "Baptême",
    intro: "Une ambiance lumineuse et personnelle : panneau d’accueil, arche et couleurs choisies pour la famille.",
    possibilities: [
      "Panneau de bienvenue",
      "Arche",
      "Décoration des tables",
      "Compositions florales",
      "Coin photo",
      "Couleurs personnalisées",
    ],
    gallery: [
      { image: "/images/photo_galerie3.jpg", caption: "Baptême rose et orange — arche, panneau et fleurs d’Inaya" },
      { image: "/images/photo_galerie1.jpg", caption: "Arche rose et ballons orange du baptême" },
      { image: "/images/photo_galerie.jpg", caption: "Panneau de bienvenue fuchsia et bouquet orange" },
      { image: "/images/photo_galerie6.jpg", caption: "Compositions florales de la célébration" },
    ],
  },
  {
    id: "fiancailles-ceremonies",
    title: "Fiançailles et cérémonies",
    shortDesc: "Espace d'honneur, cérémonies traditionnelles, dot, henné et EVJF.",
    image: "/images/realisation_evjf_rose.jpg",
    icon: "heart",
    quoteEventParam: "Fiançailles",
    intro: "Un espace d’honneur soigné pour les fiançailles, la dot, le henné ou un EVJF.",
    possibilities: [
      "Espace d’honneur",
      "Décoration de cérémonie",
      "Tables et fleurs",
      "Arche",
      "Coin photo",
    ],
    gallery: [
      { image: "/images/realisation_evjf_rose.jpg", caption: "Table et arche de ballons roses pour un EVJF" },
      { image: "/images/realisation_baby_shower_floral.jpg", caption: "Arche blanche et compositions florales" },
      { image: "/images/realisation_arche_papillons.jpg", caption: "Arche pastel pour une cérémonie" },
      { image: "/images/photo3.jpg", caption: "Table d’honneur dressée" },
    ],
  },
  {
    id: "evenements-professionnels",
    title: "Événements professionnels",
    shortDesc: "Soirées d'entreprise, dîners de gala, inaugurations et photocalls.",
    image: "/images/realisation_centre_table_floral.jpg",
    icon: "briefcase",
    quoteEventParam: "Événement d’entreprise",
    intro: "Une mise en place nette pour un dîner, une inauguration ou un photocall. Le décor s’adapte au ton de votre entreprise.",
    possibilities: [
      "Accueil et signalétique",
      "Décoration de salle",
      "Tables de dîner",
      "Photocall",
      "Éclairage d’ambiance",
    ],
    gallery: [
      { image: "/images/realisation_centre_table_floral.jpg", caption: "Table de réception dressée, verres et fleurs" },
      { image: "/images/traiteur_buffet.jpg", caption: "Buffet dressé pour une réception" },
      { image: "/images/photo3.jpg", caption: "Dressage de table pour un dîner" },
      { image: "/images/photo_galerie5.jpg", caption: "Mise en scène et accueil de la réception" },
    ],
  },
];

export const PRESTATIONS_LIST: PrestationCategory[] = [
  {
    slug: "decoration-personnalisee",
    number: "01",
    title: "Décoration personnalisée",
    shortTitle: "Décoration personnalisée",
    eyebrow: "SCÉNOGRAPHIE SUR MESURE",
    heroAccent: "personnalisée",
    heroImage: "/images/photo3.jpg",
    summary:
      "Nous créons des décorations uniques et élégantes, adaptées à vos envies, à votre thème et à votre budget.",
    description:
      "Nous créons des décorations uniques et élégantes, adaptées à vos envies, à votre thème et à votre budget.",
    quoteServiceParam: "Décoration personnalisée",
    quotePrestationParam: "Décoration personnalisée",
    quoteEventParam: "Mariage",
    points: [
      "Mariage : cérémonie, table d'honneur & tables d'invités",
      "Anniversaire : arches de ballons, backdrops & chiffres lumineux",
      "Baptême & Baby Shower : décors doux et personnalisés",
      "Fiançailles, cérémonies & événements professionnels",
    ],
    servicesProposed: [
      {
        title: "Conception & thème sur mesure",
        description:
          "Choix des couleurs, des fleurs, du mobilier et de l'art de la table selon vos envies et votre budget.",
      },
      {
        title: "Table d'honneur, arches & espace photo",
        description:
          "Mise en scène de l'espace principal avec arches fleuries, backdrops personnalisés, banquettes et éclairage.",
      },
      {
        title: "Dressage des tables & installation clé en main",
        description:
          "Livraison, mise en place complète sur le lieu de réception et démontage après votre événement.",
      },
    ],
    realisations: [
      {
        id: "deco-1",
        title: "Arche fuchsia",
        caption: "Arche de ballons fuchsia et cascade florale",
        image: "/images/realisation_arche_fuchsia.jpg",
      },
      {
        id: "deco-2",
        title: "Arche papillons",
        caption: "Arche pastel ornée de papillons",
        image: "/images/realisation_arche_papillons.jpg",
      },
      {
        id: "deco-3",
        title: "Anniversaire vert sauge",
        caption: "Chiffre 1 an, vert sauge et caramel",
        image: "/images/realisation_anniversaire_1an_sauge.jpg",
      },
      {
        id: "deco-4",
        title: "Baby shower floral",
        caption: "Arches blanches et compositions florales",
        image: "/images/realisation_baby_shower_floral.jpg",
      },
    ],
    mediaCategoryMatchers: ["mariage", "anniversaire", "baptême", "fiançailles", "réception"],
  },
  {
    slug: "service-en-salle",
    number: "03",
    title: "Service en salle",
    shortTitle: "Service en salle",
    eyebrow: "HOSPITALITÉ & EXCELLENCE",
    heroAccent: "la sérénité d'une réception fluide.",
    heroImage: "/images/photo3.jpg",
    summary:
      "Une équipe discrète, souriante et expérimentée pour prendre soin de vos invités tout au long de votre réception.",
    description:
      "Profitez pleinement de vos proches : notre équipe assure la mise en place, l'accueil et le service avec élégance, discrétion et efficacité du début à la fin de votre événement.",
    quoteServiceParam: "Service en salle",
    quotePrestationParam: "Service en salle",
    quoteEventParam: "Mariage",
    points: [
      "Dressage des tables avant l'arrivée des invités",
      "Accueil et installation des convives",
      "Service à table et service du vin d'honneur",
      "Gestion et réassort des buffets",
      "Débarrassage continu et maintien de la propreté",
    ],
    servicesProposed: [
      {
        title: "Dressage des tables",
        description:
          "Mise en place soignée du nappage, de la vaisselle, des verres, des couverts et des serviettes selon votre plan de salle.",
      },
      {
        title: "Accueil des invités & cocktail",
        description:
          "Accueil chaleureux à l'arrivée des convives, orientation vers les tables et service des boissons au vin d'honneur.",
      },
      {
        title: "Service à table & gestion des buffets",
        description:
          "Service fluide des plats à table ou tenue complète des buffets avec réassort permanent tout au long du repas.",
      },
      {
        title: "Débarrassage & remise en ordre",
        description:
          "Débarrassage discret pendant la soirée, service du gâteau et rangement de l'espace de réception.",
      },
    ],
    realisations: [
      {
        id: "salle-1",
        title: "Dressage de table & art de recevoir",
        caption: "Verrerie sur pied, fleurs et pliage de serviettes",
        image: "/images/realisation_centre_table_floral.jpg",
      },
      {
        id: "salle-2",
        title: "Table de réception dressée",
        caption: "Alignement précis des assiettes et couverts dorés",
        image: "/images/photo3.jpg",
      },
      {
        id: "salle-3",
        title: "Mise en place de salle complète",
        caption: "Coordination harmonieuse de l'espace de réception",
        image: "/images/photo_galerie3.jpg",
      },
      {
        id: "salle-4",
        title: "Tenue et gestion du buffet",
        caption: "Présentation irréprochable tout au long du service",
        image: "/images/traiteur_buffet.jpg",
      },
    ],
    mediaCategoryMatchers: ["réception", "reception", "salle"],
  },
  {
    slug: "service-traiteur",
    number: "04",
    title: "Service traiteur",
    shortTitle: "Service traiteur",
    eyebrow: "GASTRONOMIE & CONVIVIALITÉ",
    heroAccent: "des saveurs généreuses à partager.",
    heroImage: "/images/traiteur_buffet.jpg",
    summary:
      "Une cuisine savoureuse et soignée, élaborée à partir de produits frais pour vos cocktails, buffets et repas de réception.",
    description:
      "Notre service traiteur compose des menus adaptés à vos envies et au format de votre événement : pièces cocktail, buffets chauds et froids présentés en chafing dish élégants et desserts gourmands.",
    quoteServiceParam: "Service traiteur",
    quotePrestationParam: "Service traiteur",
    quoteEventParam: "Mariage",
    points: [
      "Menus personnalisés selon vos goûts et votre budget",
      "Cocktails dînatoires, vins d'honneur & bouchées salées",
      "Buffets chauds et froids présentés en chafing dish",
      "Adaptation aux régimes alimentaires (halal, végétarien, allergies)",
    ],
    servicesProposed: [
      {
        title: "Cocktails & vins d'honneur",
        description:
          "Assortiment de pièces salées, verrines et bouchées raffinées pour ouvrir votre réception avec convivialité.",
      },
      {
        title: "Buffets chauds & froids",
        description:
          "Entrées fraîches, plats généreux et accompagnements parfumés présentés dans des réchauds chafing dish dorés ou argentés.",
      },
      {
        title: "Repas de réception & douceurs",
        description:
          "Formules complètes de l'entrée au dessert avec installation et présentation soignée du buffet.",
      },
    ],
    realisations: [
      {
        id: "traiteur-1",
        title: "Buffet traiteur & présentation dorée",
        caption: "Mise en scène gourmande et généreuse pour réception",
        image: "/images/traiteur_buffet.jpg",
      },
      {
        id: "traiteur-2",
        title: "Chafing Dish doré luxe",
        caption: "Présentation élégante et maintien au chaud des plats",
        image: "/images/chafing_dish_or.jpg",
      },
      {
        id: "traiteur-3",
        title: "Chafing Dish argent vitré",
        caption: "Service buffet soigné pour vos convives",
        image: "/images/chafing_dish_argent.jpg",
      },
      {
        id: "traiteur-4",
        title: "Table de réception & gastronomie",
        caption: "Harmonie entre art de la table et plaisir culinaire",
        image: "/images/photo3.jpg",
      },
    ],
    mediaCategoryMatchers: ["traiteur", "buffet"],
  },
];

/** Anciens slugs de décoration redirigés vers la page unique « Décoration personnalisée » */
export const LEGACY_PRESTATION_SLUGS: Record<string, string> = {
  "decoration-mariage": "decoration-personnalisee",
  "decoration-anniversaire-bapteme": "decoration-personnalisee",
  "decoration-fiancailles-ceremonies": "decoration-personnalisee",
  "evenements-professionnels": "decoration-personnalisee",
};

export function getPrestationBySlug(slug: string): PrestationCategory | undefined {
  const resolved = LEGACY_PRESTATION_SLUGS[slug] || slug;
  return PRESTATIONS_LIST.find((item) => item.slug === resolved);
}

export type RentalCategoryShowcase = {
  id: string;
  title: string;
  menuLabel: string;
  shortDesc: string;
  image: string;
  badge: string;
  href: string;
};

/** Entrées du menu Prestations : les 4 activités, plus le Bloom Bar. */
export const PRESTATION_MENU_ITEMS: MainActivityCard[] = [
  ...MAIN_ACTIVITIES,
  {
    id: "bloom-bar",
    number: "05",
    title: "Le Bloom Bar",
    shortDesc: "Bar à fleurs fraîches : chaque invité compose son bouquet.",
    image: "/images/bloom_bar.jpg",
    href: "/prestations#bloom-bar",
  },
];

export const RENTAL_MENU_CATEGORIES: RentalCategoryShowcase[] = [
  {
    id: "tables",
    title: "Tables",
    menuLabel: "Tables",
    shortDesc: "Tables rondes, rectangulaires, mange-debout et tables d'honneur",
    image: "/images/table_ronde_bois.jpg",
    badge: "Mobilier",
    href: "/catalogue/tables",
  },
  {
    id: "chaises",
    title: "Chaises",
    menuLabel: "Chaises",
    shortDesc: "Chaises Napoléon, Tiffany, bistrot Capri, trônes et housses",
    image: "/images/chaise_napoleon.jpg",
    badge: "Assises",
    href: "/catalogue/chaises",
  },
  {
    id: "vaisselle",
    title: "Vaisselle & couverts",
    menuLabel: "Vaisselle & couverts",
    shortDesc: "Assiettes, verres à pied, couverts dorés et kits vaisselle",
    image: "/images/couvert_or.jpg",
    badge: "Art de la table",
    href: "/catalogue/vaisselle",
  },
  {
    id: "nappage",
    title: "Nappes & serviettes de table",
    menuLabel: "Nappes & serviettes de table",
    shortDesc: "Nappes rondes, rectangulaires et serviettes en tissu, en plusieurs couleurs",
    image: "https://static.wixstatic.com/media/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg",
    badge: "Linge de table",
    href: "/catalogue/nappage",
  },
  {
    id: "centres-table",
    title: "Centres de table & fleurs",
    menuLabel: "Centres de table & fleurs",
    shortDesc: "Chandeliers, vases, compositions florales et chemins de fleurs",
    image: "/images/realisation_centre_table_floral.jpg",
    badge: "Décor & fleurs",
    href: "/catalogue/centres-table",
  },
  {
    id: "arches",
    title: "Arches & décors",
    menuLabel: "Arches & décors",
    shortDesc: "Arches fleuries, cerisiers, demi-arches et fonds sequins",
    image: "/images/realisation_arche_fuchsia.jpg",
    badge: "Scénographie",
    href: "/catalogue/arches",
  },
  {
    id: "banquettes",
    title: "Banquettes & mobilier lounge",
    menuLabel: "Banquettes & mobilier lounge",
    shortDesc: "Banquettes capitonnées, sofas des mariés et bancs d'honneur",
    image: "/images/chaise_trone.jpg",
    badge: "Espace mariés",
    href: "/catalogue/banquettes",
  },
  {
    id: "lumineuse",
    title: "Éclairage & néons LED",
    menuLabel: "Éclairage & néons LED",
    shortDesc: "Enseignes néons LED, chiffres géants et podiums lumineux",
    image: "/images/chiffre_one.jpg",
    badge: "Lumière",
    href: "/catalogue/lumineuse",
  },
  {
    id: "candybar",
    title: "Candy Bar & présentoirs",
    menuLabel: "Candy Bar & présentoirs",
    shortDesc: "Chariots Candy Bar, cylindres, supports à gâteaux et bonbonnières",
    image: "/images/presentoirs_cylindres.jpg",
    badge: "Présentoirs",
    href: "/catalogue/candybar",
  },
  {
    id: "rideaux",
    title: "Rideaux & potelets VIP",
    menuLabel: "Rideaux & potelets VIP",
    shortDesc: "Rideaux lycra plissés, structures, potelets VIP et cordes velours",
    image: "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
    badge: "Rideaux & VIP",
    href: "/catalogue/rideaux",
  },
  {
    id: "autres-accessoires",
    title: "Autres accessoires",
    menuLabel: "Autres accessoires",
    shortDesc: "Chafing dish, cabines photo, lustres et accessoires divers",
    image: "/images/chafing_dish_or.jpg",
    badge: "Accessoires",
    href: "/catalogue/autres-accessoires",
  },
  {
    id: "panneaux",
    title: "Panneaux, chiffres & lettres géants",
    menuLabel: "Panneaux, chiffres & lettres géants",
    shortDesc: "Panneaux de décoration, chiffres géants et lettres géantes",
    image: "/images/chiffre_one.jpg",
    badge: "Signalétique",
    href: "/catalogue/panneaux",
  },
];

/**
 * Catégories principales présentées de façon compacte sur la page d'accueil
 */
export const HOME_RENTAL_CATEGORIES: RentalCategoryShowcase[] = [
  RENTAL_MENU_CATEGORIES[0], // Tables
  RENTAL_MENU_CATEGORIES[1], // Chaises
  RENTAL_MENU_CATEGORIES[2], // Vaisselle & couverts
  RENTAL_MENU_CATEGORIES[3], // Nappes & serviettes de table
  RENTAL_MENU_CATEGORIES[4], // Centres de table & fleurs
  RENTAL_MENU_CATEGORIES[5], // Arches & décors
];
