import type { RentalProduct } from "@/types/product";

export type CategorySectionConfig = {
  id: string;
  /** Libellé court affiché dans le menu, les filtres et les badges */
  category: string;
  /** Titre de la page / section (sans le mot « Location ») */
  title: string;
  subtitle: string;
  /** Petite image utilisée dans les vignettes de catégories */
  image: string;
  /** Catégories produits (base de données) regroupées dans cette rubrique */
  matchCategories: string[];
};

/**
 * Organisation simplifiée du catalogue de location.
 * Les catégories enregistrées sur les produits (Supabase / admin) restent inchangées :
 * elles sont simplement regroupées ici dans des rubriques plus lisibles.
 */
export const CATEGORY_SECTIONS: CategorySectionConfig[] = [
  {
    id: "tables",
    category: "Tables",
    title: "Tables",
    subtitle: "Tables rondes en bois, tables de banquet, mange-debout et tables d'honneur Luxury & ONE.",
    image: "/images/table_ronde_bois.jpg",
    matchCategories: ["Tables"],
  },
  {
    id: "chaises",
    category: "Chaises",
    title: "Chaises",
    subtitle: "Chaises Napoléon, Tiffany, bistrot Capri, trônes royaux et housses universelles.",
    image: "/images/chaise_napoleon.jpg",
    matchCategories: ["Chaises"],
  },
  {
    id: "vaisselle",
    category: "Vaisselle & couverts",
    title: "Vaisselle & couverts",
    subtitle: "Kits vaisselle complets, assiettes, verres à pied, couverts dorés et dessous d'assiette.",
    image: "/images/couvert_or.jpg",
    matchCategories: ["Art de la table", "Vaisselle & couverts"],
  },
  {
    id: "nappage",
    category: "Nappes & serviettes de table",
    title: "Nappes & serviettes de table",
    subtitle: "Découvrez notre sélection de nappes et serviettes de table disponibles en plusieurs couleurs pour sublimer vos événements.",
    image: "https://static.wixstatic.com/media/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg",
    matchCategories: ["Nappage & Textile", "Serviettes de table", "Nappes & serviettes de table"],
  },
  {
    id: "centres-table",
    category: "Centres de table & fleurs",
    title: "Centres de table & fleurs",
    subtitle: "Vases, chandeliers, compositions florales et chemins de fleurs.",
    image: "/images/realisation_centre_table_floral.jpg",
    matchCategories: ["Centres de table", "Compositions florales", "Centres de table & fleurs"],
  },
  {
    id: "arches",
    category: "Arches & décors",
    title: "Arches & décors",
    subtitle: "Arches fleuries, cerisiers, demi-arches, backdrops sequins et portes du Paradis.",
    image: "/images/realisation_arche_fuchsia.jpg",
    matchCategories: ["Arches & Décors", "Arches & décors"],
  },
  {
    id: "banquettes",
    category: "Banquettes & mobilier lounge",
    title: "Banquettes & mobilier lounge",
    subtitle: "Banquettes capitonnées, sofas des mariés, bancs et assises d'honneur.",
    image: "/images/chaise_trone.jpg",
    matchCategories: ["Banquettes & Lounge", "Banquettes & mobilier lounge"],
  },
  {
    id: "lumineuse",
    category: "Éclairage & néons LED",
    title: "Éclairage & néons LED",
    subtitle: "Néons LED et podiums rétro-éclairés.",
    image: "/images/chiffre_one.jpg",
    matchCategories: ["Éclairage & Néons", "Éclairage & néons LED"],
  },
  {
    id: "candybar",
    category: "Candy Bar & présentoirs",
    title: "Candy Bar & présentoirs",
    subtitle: "Chariots Candy Bar, présentoirs cylindres, supports à gâteaux et bonbonnières.",
    image: "/images/presentoirs_cylindres.jpg",
    matchCategories: ["Candy Bar & Présentoirs", "Candy Bar & présentoirs"],
  },
  {
    id: "rideaux",
    category: "Rideaux & potelets VIP",
    title: "Rideaux & potelets VIP",
    subtitle: "Rideaux lycra plissés 4 × 3 m, structures autoportantes, potelets et cordes velours.",
    image: "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
    matchCategories: ["Rideaux & Lycra", "Potelets VIP", "Rideaux & potelets VIP"],
  },
  {
    id: "autres-accessoires",
    category: "Autres accessoires",
    title: "Autres accessoires",
    subtitle: "Chafing dish, cabines photo, lustres et accessoires qui complètent votre réception.",
    image: "/images/chafing_dish_or.jpg",
    matchCategories: ["Autres accessoires", "Autre"],
  },
  {
    id: "panneaux",
    category: "Panneaux, chiffres & lettres géants",
    title: "Panneaux, chiffres & lettres géants",
    subtitle: "Panneaux de décoration, chiffres géants et lettres géantes pour personnaliser votre événement.",
    image: "/images/chiffre_one.jpg",
    matchCategories: ["Panneaux, chiffres & lettres", "Panneaux, chiffres & lettres géants"],
  },
];

/** Anciennes adresses de catégories fusionnées → nouvelle rubrique */
export const LEGACY_CATEGORY_REDIRECTS: Record<string, string> = {
  serviettes: "nappage",
  "compositions-florales": "centres-table",
  potelets: "rideaux",
};

/** Ajustements par article pour regrouper les pièces similaires */
const TITLE_OVERRIDES: { match: string; sectionId: string }[] = [
  { match: "chiffres", sectionId: "panneaux" },
  { match: "lettres géantes", sectionId: "panneaux" },
  { match: "lettres geantes", sectionId: "panneaux" },
  { match: "panneau de", sectionId: "panneaux" },
  { match: "chafing dish", sectionId: "autres-accessoires" },
  { match: "cabine", sectionId: "autres-accessoires" },
  { match: "support + lustre", sectionId: "autres-accessoires" },
  { match: "bonbonnière", sectionId: "candybar" },
  { match: "chemin de fleurs", sectionId: "centres-table" },
  { match: "porte du paradis", sectionId: "arches" },
];

const norm = (value: string | null | undefined) => (value || "").toLowerCase().trim();

/** Retourne l'identifiant de rubrique d'un produit (« autres-accessoires » par défaut). */
export function resolveSectionId(product: { title?: string; category?: string }): string {
  const title = norm(product.title);
  const override = TITLE_OVERRIDES.find((o) => title.includes(o.match));
  if (override) return override.sectionId;

  const category = norm(product.category);
  const section = CATEGORY_SECTIONS.find((sec) =>
    sec.matchCategories.some((c) => norm(c) === category)
  );
  return section ? section.id : "autres-accessoires";
}

export function getSectionById(id: string): CategorySectionConfig | undefined {
  return CATEGORY_SECTIONS.find((sec) => sec.id === id);
}

/** Ancien intitulé encore présent en base, regroupé avec les chiffres géants. */
export function canonicalProductTitle(title: string) {
  const key = title.toLowerCase().replace(/\s+/g, " ").trim();
  if (key === "location chiffres & lettres géants lumineux" || key === "location chiffres & lettres geants lumineux") {
    return "Location chiffres géants lumineux";
  }
  return title.replace(/\s+/g, " ").trim();
}

export const fallbackCatalogProducts: RentalProduct[] = [
  {
    "id": "local-chaise-napoleon",
    "title": "Location chaise Napoléon blanche",
    "description": "Assise iconique élégante avec galette molletonnée pour dîners et cérémonies.",
    "category": "Chaises",
    "price": 3.5,
    "unit": "pièce",
    "storage_path": "seed/chaise_napoleon.jpg",
    "public_url": "/images/chaise_napoleon.jpg",
    "sort_order": 1,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/chaise_napoleon.jpg",
      "https://static.wixstatic.com/media/71bdcb_36e11d88ee5f4dbab89a6d0b603b6036~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_36e11d88ee5f4dbab89a6d0b603b6036~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_7b83ebf1793a42a09e5e278b89919f64~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_7b83ebf1793a42a09e5e278b89919f64~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_70557938aa1f45febd2119e68e99b31d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_70557938aa1f45febd2119e68e99b31d~mv2.jpg"
    ]
  },
  {
    "id": "local-chaise-napoleon-noir",
    "title": "Location chaise Napoléon noire",
    "description": "La version noire ultra raffinée et laquée de la chaise Napoléon.",
    "category": "Chaises",
    "price": 4,
    "unit": "pièce",
    "storage_path": "draft/chaise_napoleon_noire",
    "public_url": "/images/chaise_napoleon_noir.jpg",
    "sort_order": 2,
    "is_published": true,
    "is_featured": false,
    "images": [
      "/images/chaise_napoleon_noir.jpg",
      "https://static.wixstatic.com/media/71bdcb_fb3a5ebdef4d45adaf494db9f064d755~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_fb3a5ebdef4d45adaf494db9f064d755~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_817d35c694b64eef8a42186df9a97976~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_817d35c694b64eef8a42186df9a97976~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8ecb9b74207e43b2a75b0d572fc2b8b5~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8ecb9b74207e43b2a75b0d572fc2b8b5~mv2.jpg"
    ]
  },
  {
    "id": "local-chaise-napoleon-plexi",
    "title": "Location chaise Napoléon plexi transparent",
    "description": "Chaise transparente effet cristal pour une réception moderne et lumineuse.",
    "category": "Chaises",
    "price": 4,
    "unit": "pièce",
    "storage_path": "draft/chaise_napoleon_plexi",
    "public_url": "/images/chaise_napoleon_plexi.jpg",
    "sort_order": 3,
    "is_published": true,
    "is_featured": false,
    "images": [
      "/images/chaise_napoleon_plexi.jpg",
      "https://static.wixstatic.com/media/71bdcb_f1d7e83f55014165beabc1f25427217b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f1d7e83f55014165beabc1f25427217b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_6a6eca5ee84241b0a770406d1dd69e70~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_6a6eca5ee84241b0a770406d1dd69e70~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c811ea1dbf94fd5be0249de0afb1dab~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c811ea1dbf94fd5be0249de0afb1dab~mv2.jpg"
    ]
  },
  {
    "id": "local-chaise-trone",
    "title": "Location chaises trône royales (Paire blanc & or)",
    "description": "Fauteuils majestueux blanc et doré capitonnés pour mariés et fêtes d'honneur.",
    "category": "Chaises",
    "price": 80,
    "unit": "paire",
    "storage_path": "seed/chaise_trone.jpg",
    "public_url": "/images/chaise_trone.jpg",
    "sort_order": 4,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/chaise_trone.jpg"
    ]
  },
  {
    "id": "local-table-ronde",
    "title": "Location table ronde en bois (Ø 150/180 cm)",
    "description": "Tables rondes conviviales et robustes pour 8 à 10 convives.",
    "category": "Tables",
    "price": 12,
    "unit": "table",
    "storage_path": "seed/table_ronde_bois.jpg",
    "public_url": "/images/table_ronde_bois.jpg",
    "sort_order": 5,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/table_ronde_bois.jpg"
    ]
  },
  {
    "id": "local-mange-debout",
    "title": "Location table haute mange-debout + housse",
    "description": "Tables hautes avec housse lycra pour vin d'honneur et cocktails.",
    "category": "Tables",
    "price": 7,
    "unit": "table",
    "storage_path": "seed/mange_debout_plus_housse.jpg",
    "public_url": "/images/mange_debout_plus_housse.jpg",
    "sort_order": 6,
    "is_published": true,
    "is_featured": false,
    "images": [
      "/images/mange_debout_plus_housse.jpg"
    ]
  },
  {
    "id": "local-table-longue",
    "title": "Location table longue rectangulaire buffet (180 cm)",
    "description": "Grandes tables pliantes pour buffets traiteur et tablées de banquet.",
    "category": "Tables",
    "price": 6,
    "unit": "table",
    "storage_path": "seed/table_longue_rectangulaire_plastique.jpg",
    "public_url": "/images/table_longue_rectangulaire_plastique.jpg",
    "sort_order": 7,
    "is_published": true,
    "is_featured": false,
    "images": [
      "/images/table_longue_rectangulaire_plastique.jpg"
    ]
  },
  {
    "id": "local-table-one",
    "title": "Location Table One + verre trempé",
    "description": "Table d'honneur moderne avec plateau verre pour réceptions d'exception.",
    "category": "Tables",
    "price": 45,
    "unit": "table",
    "storage_path": "seed/table_one.jpg",
    "public_url": "/images/table_one.jpg",
    "sort_order": 8,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/table_one.jpg"
    ]
  },
  {
    "id": "local-chafing-argent",
    "title": "Location chafing dish argent buffet",
    "description": "Réchaud de buffet rond en inox avec couvercle vitré transparent.",
    "category": "Art de la table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "seed/chafing_dish_argent.jpg",
    "public_url": "/images/chafing_dish_argent.jpg",
    "sort_order": 9,
    "is_published": true,
    "is_featured": false,
    "images": [
      "/images/chafing_dish_argent.jpg"
    ]
  },
  {
    "id": "local-chafing-or",
    "title": "Location chafing dish doré luxe buffet",
    "description": "Réchaud de buffet finition or poli miroir pour service traiteur chic.",
    "category": "Art de la table",
    "price": 18,
    "unit": "pièce",
    "storage_path": "seed/chafing_dish_or.jpg",
    "public_url": "/images/chafing_dish_or.jpg",
    "sort_order": 10,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/chafing_dish_or.jpg"
    ]
  },
  {
    "id": "local-chiffre-lumineux",
    "title": "Location chiffres géants lumineux",
    "description": "Chiffres géants garnis de ballons ou rétro-éclairés pour marquer l'âge ou une date.",
    "category": "Panneaux, chiffres & lettres",
    "price": 45,
    "unit": "pièce",
    "storage_path": "seed/chiffre_one.jpg",
    "public_url": "/images/chiffre_one.jpg",
    "sort_order": 11,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/chiffre_one.jpg"
    ]
  },
  {
    "id": "local-presentoirs-cylindres",
    "title": "Location set de présentoirs cylindres blancs (5 hauteurs)",
    "description": "Socles cylindriques épurés pour wedding cake, douceurs ou fleurs.",
    "category": "Candy Bar & Présentoirs",
    "price": 35,
    "unit": "set",
    "storage_path": "seed/presentoirs_cylindres.jpg",
    "public_url": "/images/presentoirs_cylindres.jpg",
    "sort_order": 12,
    "is_published": true,
    "is_featured": true,
    "images": [
      "/images/presentoirs_cylindres.jpg"
    ]
  },
  {
    "id": "mdecor-location-chaise-bistrot-capri",
    "title": "Location chaise bistrot capri",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Chaises",
    "price": 3,
    "unit": "pièce",
    "storage_path": "mdecor/location-chaise-bistrot-capri",
    "public_url": "https://static.wixstatic.com/media/71bdcb_66bc3be7011e4def8b18e81d15026be8~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_66bc3be7011e4def8b18e81d15026be8~mv2.jpg",
    "sort_order": 13,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_66bc3be7011e4def8b18e81d15026be8~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_66bc3be7011e4def8b18e81d15026be8~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_66bc3be7011e4def8b18e81d15026be8~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_66bc3be7011e4def8b18e81d15026be8~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5147d08b5cb84e01b28339e843ee390c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5147d08b5cb84e01b28339e843ee390c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_a69dd02582ab45b8948f12513c49f38d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_a69dd02582ab45b8948f12513c49f38d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-chaise-tiffany-or",
    "title": "Location chaise Tiffany or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Chaises",
    "price": 5,
    "unit": "pièce",
    "storage_path": "mdecor/location-chaise-tiffany-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_6de4dc5c715f482f864741607b8aa842~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6de4dc5c715f482f864741607b8aa842~mv2.jpg",
    "sort_order": 14,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_6de4dc5c715f482f864741607b8aa842~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6de4dc5c715f482f864741607b8aa842~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_6de4dc5c715f482f864741607b8aa842~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_6de4dc5c715f482f864741607b8aa842~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_66555c701aef46a68111aa8061f3e4a5~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_66555c701aef46a68111aa8061f3e4a5~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_eb9c91b7f62848a8a8f9d7c65950c22d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_eb9c91b7f62848a8a8f9d7c65950c22d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-housse-de-chaise-universelle",
    "title": "Location housse de chaise universelle",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Chaises",
    "price": 2,
    "unit": "pièce",
    "storage_path": "mdecor/location-housse-de-chaise-universelle",
    "public_url": "https://static.wixstatic.com/media/71bdcb_4b909e34e56046ff80bf1c7f9e2a02ec~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_4b909e34e56046ff80bf1c7f9e2a02ec~mv2.jpg",
    "sort_order": 15,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_4b909e34e56046ff80bf1c7f9e2a02ec~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_4b909e34e56046ff80bf1c7f9e2a02ec~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_4b909e34e56046ff80bf1c7f9e2a02ec~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_4b909e34e56046ff80bf1c7f9e2a02ec~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-table-luxury-blanche",
    "title": "Location table luxury blanche",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Tables",
    "price": 50,
    "unit": "table",
    "storage_path": "mdecor/location-table-luxury-blanche",
    "public_url": "https://static.wixstatic.com/media/71bdcb_548638b0adcc40d2be97cd55eb6bf7a4~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_548638b0adcc40d2be97cd55eb6bf7a4~mv2.jpg",
    "sort_order": 16,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_548638b0adcc40d2be97cd55eb6bf7a4~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_548638b0adcc40d2be97cd55eb6bf7a4~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_548638b0adcc40d2be97cd55eb6bf7a4~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_548638b0adcc40d2be97cd55eb6bf7a4~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_7dda236484aa4f738288f937722557e1~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_7dda236484aa4f738288f937722557e1~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_04903f06be1046c68f89203e1461b627~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_04903f06be1046c68f89203e1461b627~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_af7c4c9b34164778835bbdac3ae2b50d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_af7c4c9b34164778835bbdac3ae2b50d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-table-luxury-or",
    "title": "Location table luxury or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Tables",
    "price": 50,
    "unit": "table",
    "storage_path": "mdecor/location-table-luxury-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_894bf446a14c4e059aabf51240cf4e9b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_894bf446a14c4e059aabf51240cf4e9b~mv2.jpg",
    "sort_order": 17,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_894bf446a14c4e059aabf51240cf4e9b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_894bf446a14c4e059aabf51240cf4e9b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_894bf446a14c4e059aabf51240cf4e9b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_894bf446a14c4e059aabf51240cf4e9b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9794743d79914a1c9d0e2eecea67cb3a~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9794743d79914a1c9d0e2eecea67cb3a~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_acf4e537b8024435a0842ac96f7793be~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_acf4e537b8024435a0842ac96f7793be~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_13df92f3d2c14c3baa31595ea0658d20~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_13df92f3d2c14c3baa31595ea0658d20~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-table-haute-mange-debout",
    "title": "Location table haute mange debout",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Tables",
    "price": 5,
    "unit": "table",
    "storage_path": "mdecor/location-table-haute-mange-debout",
    "public_url": "https://static.wixstatic.com/media/71bdcb_47d9992a1958474792d5c1b61d7a7b8e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_47d9992a1958474792d5c1b61d7a7b8e~mv2.jpg",
    "sort_order": 18,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_47d9992a1958474792d5c1b61d7a7b8e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_47d9992a1958474792d5c1b61d7a7b8e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_47d9992a1958474792d5c1b61d7a7b8e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_47d9992a1958474792d5c1b61d7a7b8e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_b687b8afa3724e2bab32fa19eddc3e8a~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_b687b8afa3724e2bab32fa19eddc3e8a~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_172c19a5423e4687b881a1915ead7a90~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_172c19a5423e4687b881a1915ead7a90~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-table-rectangulaire",
    "title": "Location table rectangulaire",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Tables",
    "price": 5,
    "unit": "table",
    "storage_path": "mdecor/location-table-rectangulaire",
    "public_url": "https://static.wixstatic.com/media/71bdcb_691de96d3e1f4b0388daddd956481f00~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_691de96d3e1f4b0388daddd956481f00~mv2.jpg",
    "sort_order": 19,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_691de96d3e1f4b0388daddd956481f00~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_691de96d3e1f4b0388daddd956481f00~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_691de96d3e1f4b0388daddd956481f00~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_691de96d3e1f4b0388daddd956481f00~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_203e6eff1db54078a4bab1c084f0acd4~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_203e6eff1db54078a4bab1c084f0acd4~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_66654e066a5d45f29570efbc53dc8d65~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_66654e066a5d45f29570efbc53dc8d65~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_393eba5072d648819ed516be238122f0~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_393eba5072d648819ed516be238122f0~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-table-pliante-152-cm",
    "title": "Location table pliante 152 cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Tables",
    "price": 5,
    "unit": "table",
    "storage_path": "mdecor/location-table-pliante-152-cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_42dfc127bcc7482895ad3f7eef7a4347~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_42dfc127bcc7482895ad3f7eef7a4347~mv2.jpg",
    "sort_order": 20,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_42dfc127bcc7482895ad3f7eef7a4347~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_42dfc127bcc7482895ad3f7eef7a4347~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_42dfc127bcc7482895ad3f7eef7a4347~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_42dfc127bcc7482895ad3f7eef7a4347~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_852536822ca64344b7c4090dbd30a2c5~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_852536822ca64344b7c4090dbd30a2c5~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_4be4ec3f8603476fbada489753fb5c37~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_4be4ec3f8603476fbada489753fb5c37~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_6c187296d11e4486b43db6679649cbbe~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_6c187296d11e4486b43db6679649cbbe~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-prune-290cm",
    "title": "Location nappe ronde prune Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-prune-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg",
    "sort_order": 21,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-rose-tendre-290cm",
    "title": "Location nappe ronde rose tendre Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-rose-tendre-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg",
    "sort_order": 22,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-vert-emeraude-290cm",
    "title": "Location nappe ronde vert émeraude Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-vert-emeraude-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg",
    "sort_order": 23,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-bordeaux-290cm",
    "title": "Location nappe ronde bordeaux Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-bordeaux-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg",
    "sort_order": 24,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-ivoire-290cm",
    "title": "Location nappe ronde ivoire Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-ivoire-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg",
    "sort_order": 25,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-bleu-ciel-290cm",
    "title": "Location nappe ronde bleu ciel Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-bleu-ciel-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg",
    "sort_order": 26,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-bleu-marine-290cm",
    "title": "Location nappe ronde bleu marine Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-bleu-marine-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg",
    "sort_order": 27,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-noire-290cm",
    "title": "Location nappe ronde noire Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-noire-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg",
    "sort_order": 28,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-blanche-290cm",
    "title": "Location nappe ronde blanche Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-blanche-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg",
    "sort_order": 29,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_a4c4a6d4efd24e0c809e1d370e2c27f7~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-ronde-vert-sauge-290cm",
    "title": "Location nappe ronde vert sauge Ø 290cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-ronde-vert-sauge-290cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg",
    "sort_order": 30,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_f01375ff41914cb796e010a4d74f1c9c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f01375ff41914cb796e010a4d74f1c9c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9853fbc838a04156bb39519c1288ab8e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9853fbc838a04156bb39519c1288ab8e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-nappe-rectangulaire-blanche-240-x175cm",
    "title": "Location Nappe rectangulaire blanche 240 X175CM",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Nappage & Textile",
    "price": 10,
    "unit": "nappe",
    "storage_path": "mdecor/location-nappe-rectangulaire-blanche-240-x175cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_abc0dceca925447ba87ec00365c24baf~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_abc0dceca925447ba87ec00365c24baf~mv2.jpg",
    "sort_order": 31,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_abc0dceca925447ba87ec00365c24baf~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_abc0dceca925447ba87ec00365c24baf~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_abc0dceca925447ba87ec00365c24baf~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_abc0dceca925447ba87ec00365c24baf~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-lycra-plisse-noir-4x3m",
    "title": "Location kit lycra plissé noir 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 50,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-lycra-plisse-noir-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
    "sort_order": 32,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-lycra-plisse-ivoire-4x3m",
    "title": "Location kit lycra plissé ivoire 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 50,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-lycra-plisse-ivoire-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg",
    "sort_order": 33,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-lycra-plisse-rose-4x3m",
    "title": "Location kit lycra plissé rose 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 50,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-lycra-plisse-rose-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg",
    "sort_order": 34,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-lycra-plisse-blanc-4x3m",
    "title": "Location kit lycra plissé blanc 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 50,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-lycra-plisse-blanc-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg",
    "sort_order": 35,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-rideau-lycra-plisse-rose-4x3m",
    "title": "Location rideau lycra plissé rose 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-rideau-lycra-plisse-rose-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg",
    "sort_order": 36,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_d5a6c1c81644441a86b1babed0cfcf72~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-rideau-lycra-plisse-ivoire-4x3m",
    "title": "Location rideau lycra plissé ivoire 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-rideau-lycra-plisse-ivoire-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg",
    "sort_order": 37,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8d90e48caf124948afd5226f5ab896bc~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-rideau-lycra-plisse-noir-4x3m",
    "title": "Location rideau lycra plissé noir 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-rideau-lycra-plisse-noir-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
    "sort_order": 38,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_27ed93ef93f5420c96a06b236d4f2717~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-rideau-lycra-plisse-blanc-4x3m",
    "title": "Location rideau lycra plissé blanc 4X3M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-rideau-lycra-plisse-blanc-4x3m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg",
    "sort_order": 39,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_96fbdd74d0344bd6ba1b7d0310d7aeae~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-auto-portant",
    "title": "Location kit auto portant",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Rideaux & Lycra",
    "price": 35,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-auto-portant",
    "public_url": "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg",
    "sort_order": 40,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_ede7a131b3da4fc3a9510b0037119ab7~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ede7a131b3da4fc3a9510b0037119ab7~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8edde74b583a45aca1e86004a12debfa~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8edde74b583a45aca1e86004a12debfa~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-bleu-marine-50-50cm",
    "title": "Location serviette de table bleu marine 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-bleu-marine-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_86a6337e7da4473fbcefcf85916ddf1c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_86a6337e7da4473fbcefcf85916ddf1c~mv2.jpg",
    "sort_order": 41,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_86a6337e7da4473fbcefcf85916ddf1c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_86a6337e7da4473fbcefcf85916ddf1c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_86a6337e7da4473fbcefcf85916ddf1c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_86a6337e7da4473fbcefcf85916ddf1c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-bleu-ciel-50-50cm",
    "title": "Location serviette de table bleu ciel 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-bleu-ciel-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8a00b351de484d5597be8712c82c6e13~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8a00b351de484d5597be8712c82c6e13~mv2.jpg",
    "sort_order": 42,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8a00b351de484d5597be8712c82c6e13~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8a00b351de484d5597be8712c82c6e13~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8a00b351de484d5597be8712c82c6e13~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8a00b351de484d5597be8712c82c6e13~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-grise-50-50cm",
    "title": "Location serviette de table grise 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-grise-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_3ca017d474464f2582402925202609ab~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3ca017d474464f2582402925202609ab~mv2.jpg",
    "sort_order": 43,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_3ca017d474464f2582402925202609ab~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3ca017d474464f2582402925202609ab~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_3ca017d474464f2582402925202609ab~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_3ca017d474464f2582402925202609ab~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-ivoire-50-50cm",
    "title": "Location serviette de table ivoire 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-ivoire-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_9faf398037a64c888f5ae1d9901b1006~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9faf398037a64c888f5ae1d9901b1006~mv2.jpg",
    "sort_order": 44,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_9faf398037a64c888f5ae1d9901b1006~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9faf398037a64c888f5ae1d9901b1006~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9faf398037a64c888f5ae1d9901b1006~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9faf398037a64c888f5ae1d9901b1006~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-vert-sauge-50-50cm",
    "title": "Location serviette de table vert sauge 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-vert-sauge-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_5a4703cb65de458e829d51ac08e21d52~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5a4703cb65de458e829d51ac08e21d52~mv2.jpg",
    "sort_order": 45,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_5a4703cb65de458e829d51ac08e21d52~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5a4703cb65de458e829d51ac08e21d52~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5a4703cb65de458e829d51ac08e21d52~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5a4703cb65de458e829d51ac08e21d52~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-rouge-50-50cm",
    "title": "Location serviette de table rouge 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-rouge-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_c829d50d424b4f29b927e9702782017f~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c829d50d424b4f29b927e9702782017f~mv2.jpg",
    "sort_order": 46,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_c829d50d424b4f29b927e9702782017f~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c829d50d424b4f29b927e9702782017f~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c829d50d424b4f29b927e9702782017f~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c829d50d424b4f29b927e9702782017f~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-vert-emeraude-50-50cm",
    "title": "Location serviette de table vert émeraude 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-vert-emeraude-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_9f2e79a996e440e6bc43d173213e3276~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9f2e79a996e440e6bc43d173213e3276~mv2.jpg",
    "sort_order": 47,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_9f2e79a996e440e6bc43d173213e3276~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9f2e79a996e440e6bc43d173213e3276~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9f2e79a996e440e6bc43d173213e3276~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9f2e79a996e440e6bc43d173213e3276~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-noire-50-50cm",
    "title": "Location serviette de table noire 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-noire-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_d0883f32b9b84d23951a8700edfd75fb~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_d0883f32b9b84d23951a8700edfd75fb~mv2.jpg",
    "sort_order": 48,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_d0883f32b9b84d23951a8700edfd75fb~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_d0883f32b9b84d23951a8700edfd75fb~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_d0883f32b9b84d23951a8700edfd75fb~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_d0883f32b9b84d23951a8700edfd75fb~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-nude-50-50cm",
    "title": "Location serviette de table nude 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-nude-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_db0b6196744846d9acd7ab0bcbd2e107~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_db0b6196744846d9acd7ab0bcbd2e107~mv2.jpg",
    "sort_order": 49,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_db0b6196744846d9acd7ab0bcbd2e107~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_db0b6196744846d9acd7ab0bcbd2e107~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_db0b6196744846d9acd7ab0bcbd2e107~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_db0b6196744846d9acd7ab0bcbd2e107~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-serviette-de-table-blanche-50-50cm",
    "title": "Location serviette de table blanche 50/50cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Serviettes de table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-serviette-de-table-blanche-50-50cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_9ae21661f8514a6cb054f08b52c56a65~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9ae21661f8514a6cb054f08b52c56a65~mv2.jpg",
    "sort_order": 50,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_9ae21661f8514a6cb054f08b52c56a65~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9ae21661f8514a6cb054f08b52c56a65~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_9ae21661f8514a6cb054f08b52c56a65~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_9ae21661f8514a6cb054f08b52c56a65~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arche-en-cerisier-rose-2m20",
    "title": "Location arche en cerisier rose 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 130,
    "unit": "arche",
    "storage_path": "mdecor/location-arche-en-cerisier-rose-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_aae3a3ed92a4456d9a03583df071a58a~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_aae3a3ed92a4456d9a03583df071a58a~mv2.jpg",
    "sort_order": 51,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_aae3a3ed92a4456d9a03583df071a58a~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_aae3a3ed92a4456d9a03583df071a58a~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_aae3a3ed92a4456d9a03583df071a58a~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_aae3a3ed92a4456d9a03583df071a58a~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arche-en-cerisier-blanc-2m20",
    "title": "Location arche en cerisier blanc 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 130,
    "unit": "arche",
    "storage_path": "mdecor/location-arche-en-cerisier-blanc-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_fb893c59c52043e0904d0013e5477d39~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_fb893c59c52043e0904d0013e5477d39~mv2.jpg",
    "sort_order": 52,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_fb893c59c52043e0904d0013e5477d39~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_fb893c59c52043e0904d0013e5477d39~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_fb893c59c52043e0904d0013e5477d39~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_fb893c59c52043e0904d0013e5477d39~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arche-bal-fleurie-rectangulaire-2m20",
    "title": "Location arche bal fleurie rectangulaire 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 300,
    "unit": "arche",
    "storage_path": "mdecor/location-arche-bal-fleurie-rectangulaire-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_0d73f3cb04624f57b647658a65d09bdc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_0d73f3cb04624f57b647658a65d09bdc~mv2.jpg",
    "sort_order": 53,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_0d73f3cb04624f57b647658a65d09bdc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_0d73f3cb04624f57b647658a65d09bdc~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_0d73f3cb04624f57b647658a65d09bdc~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_0d73f3cb04624f57b647658a65d09bdc~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arche-d-entree-rectangulaire-2m20",
    "title": "Location arche d'entrée rectangulaire 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 350,
    "unit": "arche",
    "storage_path": "mdecor/location-arche-d-entree-rectangulaire-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_428ebfe4632e401dadbf767f94a6d0ae~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_428ebfe4632e401dadbf767f94a6d0ae~mv2.jpg",
    "sort_order": 54,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_428ebfe4632e401dadbf767f94a6d0ae~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_428ebfe4632e401dadbf767f94a6d0ae~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arche-bal-pampas-rectangulaire-2m20",
    "title": "Location arche bal pampas rectangulaire 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 400,
    "unit": "arche",
    "storage_path": "mdecor/location-arche-bal-pampas-rectangulaire-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f7abb9cd72cd4dbca15fc8fe7b031d0e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f7abb9cd72cd4dbca15fc8fe7b031d0e~mv2.jpg",
    "sort_order": 55,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f7abb9cd72cd4dbca15fc8fe7b031d0e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f7abb9cd72cd4dbca15fc8fe7b031d0e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_f7abb9cd72cd4dbca15fc8fe7b031d0e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f7abb9cd72cd4dbca15fc8fe7b031d0e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-demi-arche-pampas-2m20",
    "title": "Location demi arche pampas  2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 200,
    "unit": "arche",
    "storage_path": "mdecor/location-demi-arche-pampas-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_ca2c7247c9da42fe9a5a41a2d9345b3a~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ca2c7247c9da42fe9a5a41a2d9345b3a~mv2.jpg",
    "sort_order": 56,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_ca2c7247c9da42fe9a5a41a2d9345b3a~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ca2c7247c9da42fe9a5a41a2d9345b3a~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_ca2c7247c9da42fe9a5a41a2d9345b3a~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ca2c7247c9da42fe9a5a41a2d9345b3a~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-demi-arche-gypso-2m20",
    "title": "Location demi arche gypso 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 200,
    "unit": "arche",
    "storage_path": "mdecor/location-demi-arche-gypso-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_93ed5783eb6848f2b9f98d18e612c27d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_93ed5783eb6848f2b9f98d18e612c27d~mv2.jpg",
    "sort_order": 57,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_93ed5783eb6848f2b9f98d18e612c27d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_93ed5783eb6848f2b9f98d18e612c27d~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_93ed5783eb6848f2b9f98d18e612c27d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_93ed5783eb6848f2b9f98d18e612c27d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-demi-arche-blanche-2m20",
    "title": "Location demi arche blanche 2m20",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 200,
    "unit": "arche",
    "storage_path": "mdecor/location-demi-arche-blanche-2m20",
    "public_url": "https://static.wixstatic.com/media/71bdcb_522eabf8d31749b5a5b5e64b3ffaa03b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_522eabf8d31749b5a5b5e64b3ffaa03b~mv2.jpg",
    "sort_order": 58,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_522eabf8d31749b5a5b5e64b3ffaa03b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_522eabf8d31749b5a5b5e64b3ffaa03b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_522eabf8d31749b5a5b5e64b3ffaa03b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_522eabf8d31749b5a5b5e64b3ffaa03b~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arbre-cerisier-rose-200-cm",
    "title": "Location arbre cerisier rose 200 cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 50,
    "unit": "arbre",
    "storage_path": "mdecor/location-arbre-cerisier-rose-200-cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_c5c1e70883f04f0c8bcaac06fae992e3~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c5c1e70883f04f0c8bcaac06fae992e3~mv2.jpg",
    "sort_order": 59,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_c5c1e70883f04f0c8bcaac06fae992e3~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c5c1e70883f04f0c8bcaac06fae992e3~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c5c1e70883f04f0c8bcaac06fae992e3~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c5c1e70883f04f0c8bcaac06fae992e3~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-arbre-cerisier-blanc-200-cm",
    "title": "Location arbre cerisier blanc 200 cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 50,
    "unit": "arbre",
    "storage_path": "mdecor/location-arbre-cerisier-blanc-200-cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_ae5df1b2cebf42deba1ca48db62e9a63~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ae5df1b2cebf42deba1ca48db62e9a63~mv2.jpg",
    "sort_order": 60,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_ae5df1b2cebf42deba1ca48db62e9a63~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ae5df1b2cebf42deba1ca48db62e9a63~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_ae5df1b2cebf42deba1ca48db62e9a63~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ae5df1b2cebf42deba1ca48db62e9a63~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-dessous-d-assiette-en-rotin",
    "title": "Location dessous d'assiette en rotin",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-dessous-d-assiette-en-rotin",
    "public_url": "https://static.wixstatic.com/media/71bdcb_a2a156fa68744b20b534df011194335e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a2a156fa68744b20b534df011194335e~mv2.jpg",
    "sort_order": 61,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_a2a156fa68744b20b534df011194335e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a2a156fa68744b20b534df011194335e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-de-verres-a-pied-44-cl",
    "title": "Location de verres à pied 44 cl",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 0.3,
    "unit": "verre",
    "storage_path": "mdecor/location-de-verres-a-pied-44-cl",
    "public_url": "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg",
    "sort_order": 62,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-de-verres-a-pied-30-cl",
    "title": "Location de verres à pied 30 cl",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 0.3,
    "unit": "verre",
    "storage_path": "mdecor/location-de-verres-a-pied-30-cl",
    "public_url": "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
    "sort_order": 63,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-petite-assiette-classico",
    "title": "Location petite assiette classico",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 0.8,
    "unit": "pièce",
    "storage_path": "mdecor/location-petite-assiette-classico",
    "public_url": "https://static.wixstatic.com/media/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg",
    "sort_order": 64,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-grande-assiette-classico",
    "title": "Location grande assiette classico",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 0.8,
    "unit": "pièce",
    "storage_path": "mdecor/location-grande-assiette-classico",
    "public_url": "https://static.wixstatic.com/media/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg",
    "sort_order": 65,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_1511f8eacd9d49318d4dc703d8df39ed~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-petite-assiette-nelie",
    "title": "Location petite assiette Nelie",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-petite-assiette-nelie",
    "public_url": "https://static.wixstatic.com/media/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg",
    "sort_order": 66,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_62c6a0495fbd42b48f830c72f347024a~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_62c6a0495fbd42b48f830c72f347024a~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-grande-assiette-nelie",
    "title": "Location grande assiette Nelie",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-grande-assiette-nelie",
    "public_url": "https://static.wixstatic.com/media/71bdcb_a47c44b59c8f4c5d805b741611d97982~mv2.avif/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a47c44b59c8f4c5d805b741611d97982~mv2.avif",
    "sort_order": 67,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_a47c44b59c8f4c5d805b741611d97982~mv2.avif/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a47c44b59c8f4c5d805b741611d97982~mv2.avif",
      "https://static.wixstatic.com/media/71bdcb_a47c44b59c8f4c5d805b741611d97982~mv2.avif/v1/fill/w_900,h_900,al_c,q_85/71bdcb_a47c44b59c8f4c5d805b741611d97982~mv2.avif",
      "https://static.wixstatic.com/media/71bdcb_ae2ebd05f1814ac9adfd93142a192b0d~mv2.avif/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ae2ebd05f1814ac9adfd93142a192b0d~mv2.avif",
      "https://static.wixstatic.com/media/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5714785c241548039b11d35165156bf7~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-couverts-or",
    "title": "Location couverts or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1.2,
    "unit": "set",
    "storage_path": "mdecor/location-couverts-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
    "sort_order": 68,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-vaisselle-complet",
    "title": "Location Kit vaisselle complet",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 3,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-vaisselle-complet",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
    "sort_order": 69,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-vaisselle-complet-bleue-retine",
    "title": "Location Kit vaisselle complet bleue rétine",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 3,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-vaisselle-complet-bleue-retine",
    "public_url": "https://static.wixstatic.com/media/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg",
    "sort_order": 70,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-vaisselle-complet-terre-cuite",
    "title": "Location Kit vaisselle complet terre cuite",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 3,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-vaisselle-complet-terre-cuite",
    "public_url": "https://static.wixstatic.com/media/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg",
    "sort_order": 71,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-vaisselle-complet-or-amp-blanc",
    "title": "Location Kit vaisselle complet or &amp; blanc",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 3,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-vaisselle-complet-or-amp-blanc",
    "public_url": "https://static.wixstatic.com/media/71bdcb_95a5f8e6243d4ce394749a17cb360225~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_95a5f8e6243d4ce394749a17cb360225~mv2.jpg",
    "sort_order": 72,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_95a5f8e6243d4ce394749a17cb360225~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_95a5f8e6243d4ce394749a17cb360225~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-kit-vaisselle-complet-or-amp-transparent",
    "title": "Location Kit vaisselle complet or &amp; transparent",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 3,
    "unit": "kit",
    "storage_path": "mdecor/location-kit-vaisselle-complet-or-amp-transparent",
    "public_url": "https://static.wixstatic.com/media/71bdcb_90403dc91a444d948991e407ac44a6c2~mv2.avif/v1/fill/w_600,h_600,al_c,q_85/71bdcb_90403dc91a444d948991e407ac44a6c2~mv2.avif",
    "sort_order": 73,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_90403dc91a444d948991e407ac44a6c2~mv2.avif/v1/fill/w_600,h_600,al_c,q_85/71bdcb_90403dc91a444d948991e407ac44a6c2~mv2.avif",
      "https://static.wixstatic.com/media/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8418442d10494689be08f4a3cd331b87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cf3af78ad88245679ae126468b0c3860~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5c11fa7539454818b1a0eec48e1b2eac~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c19d50e474e94708a454fc0f7ed04511~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_601980792ac149b0808689cb914a1c7c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-bonbonniere-en-verre-style-confiseur",
    "title": "Location bonbonnière en verre style confiseur",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 2,
    "unit": "verre",
    "storage_path": "mdecor/location-bonbonniere-en-verre-style-confiseur",
    "public_url": "https://static.wixstatic.com/media/71bdcb_438850334c19448eaf854f3a9801ab8d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_438850334c19448eaf854f3a9801ab8d~mv2.jpg",
    "sort_order": 74,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_438850334c19448eaf854f3a9801ab8d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_438850334c19448eaf854f3a9801ab8d~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_438850334c19448eaf854f3a9801ab8d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_438850334c19448eaf854f3a9801ab8d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-grande-assiette-terre-cuite",
    "title": "Location grande assiette terre cuite",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-grande-assiette-terre-cuite",
    "public_url": "https://static.wixstatic.com/media/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg",
    "sort_order": 75,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_44c813df376e45588db4d55f0f1f625d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-grande-assiette-bleue-retine",
    "title": "Location grande assiette bleue rétine",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-grande-assiette-bleue-retine",
    "public_url": "https://static.wixstatic.com/media/71bdcb_90201bde16c94a699167f3c0323822fc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_90201bde16c94a699167f3c0323822fc~mv2.jpg",
    "sort_order": 76,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_90201bde16c94a699167f3c0323822fc~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_90201bde16c94a699167f3c0323822fc~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_90201bde16c94a699167f3c0323822fc~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_90201bde16c94a699167f3c0323822fc~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-petite-assiette-bleue-retine",
    "title": "Location petite assiette bleue rétine",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Art de la table",
    "price": 1,
    "unit": "pièce",
    "storage_path": "mdecor/location-petite-assiette-bleue-retine",
    "public_url": "https://static.wixstatic.com/media/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg",
    "sort_order": 77,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_549a4456e07d46a4850714575cc7952e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-lumineux-valentine-s-day",
    "title": "Location lumineux Valentine's Day",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 20,
    "unit": "location",
    "storage_path": "mdecor/location-lumineux-valentine-s-day",
    "public_url": "https://static.wixstatic.com/media/71bdcb_ff1c764918a64e02b14ecf91862e9a00~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ff1c764918a64e02b14ecf91862e9a00~mv2.jpg",
    "sort_order": 78,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_ff1c764918a64e02b14ecf91862e9a00~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ff1c764918a64e02b14ecf91862e9a00~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-lumineux-wedding",
    "title": "Location lumineux Wedding",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 20,
    "unit": "location",
    "storage_path": "mdecor/location-lumineux-wedding",
    "public_url": "https://static.wixstatic.com/media/71bdcb_a989b7357f6848548af539dbe4e20c49~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a989b7357f6848548af539dbe4e20c49~mv2.jpg",
    "sort_order": 79,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_a989b7357f6848548af539dbe4e20c49~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a989b7357f6848548af539dbe4e20c49~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_a989b7357f6848548af539dbe4e20c49~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_a989b7357f6848548af539dbe4e20c49~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-lumineux-just-married",
    "title": "Location lumineux Just Married",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 20,
    "unit": "location",
    "storage_path": "mdecor/location-lumineux-just-married",
    "public_url": "https://static.wixstatic.com/media/71bdcb_c596982bfcb5457b82f10f7b3c184067~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c596982bfcb5457b82f10f7b3c184067~mv2.jpg",
    "sort_order": 80,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_c596982bfcb5457b82f10f7b3c184067~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c596982bfcb5457b82f10f7b3c184067~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c596982bfcb5457b82f10f7b3c184067~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c596982bfcb5457b82f10f7b3c184067~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-lumineux-happy-birthday",
    "title": "Location lumineux Happy Birthday",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 20,
    "unit": "location",
    "storage_path": "mdecor/location-lumineux-happy-birthday",
    "public_url": "https://static.wixstatic.com/media/71bdcb_6b6de33de820436880b68b38a39747f5~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6b6de33de820436880b68b38a39747f5~mv2.jpg",
    "sort_order": 81,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_6b6de33de820436880b68b38a39747f5~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6b6de33de820436880b68b38a39747f5~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_6b6de33de820436880b68b38a39747f5~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_6b6de33de820436880b68b38a39747f5~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-lumineux-baby-girl",
    "title": "Location lumineux Baby Girl",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 20,
    "unit": "location",
    "storage_path": "mdecor/location-lumineux-baby-girl",
    "public_url": "https://static.wixstatic.com/media/71bdcb_be718b0427434eccbb3a7c2a22609343~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_be718b0427434eccbb3a7c2a22609343~mv2.jpg",
    "sort_order": 82,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_be718b0427434eccbb3a7c2a22609343~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_be718b0427434eccbb3a7c2a22609343~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_be718b0427434eccbb3a7c2a22609343~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_be718b0427434eccbb3a7c2a22609343~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-lumineux-baby-boy",
    "title": "Location lumineux Baby Boy",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 20,
    "unit": "location",
    "storage_path": "mdecor/location-lumineux-baby-boy",
    "public_url": "https://static.wixstatic.com/media/71bdcb_1adb63f3f78548998643b2a4cd78c889~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1adb63f3f78548998643b2a4cd78c889~mv2.png",
    "sort_order": 83,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_1adb63f3f78548998643b2a4cd78c889~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1adb63f3f78548998643b2a4cd78c889~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_1adb63f3f78548998643b2a4cd78c889~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_1adb63f3f78548998643b2a4cd78c889~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-support-centre-de-table",
    "title": "Location support centre de table",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 50,
    "unit": "pièce",
    "storage_path": "mdecor/location-support-centre-de-table",
    "public_url": "https://static.wixstatic.com/media/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg",
    "sort_order": 84,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_865fa15962b849bfbdb055ecca29952d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_865fa15962b849bfbdb055ecca29952d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-vase-clarinet-en-metal-couleur-or",
    "title": "Location vase clarinet en métal couleur or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 10,
    "unit": "pièce",
    "storage_path": "mdecor/location-vase-clarinet-en-metal-couleur-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_c8bfc20df82247e9b853c8b323a3fc87~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c8bfc20df82247e9b853c8b323a3fc87~mv2.jpg",
    "sort_order": 85,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_c8bfc20df82247e9b853c8b323a3fc87~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c8bfc20df82247e9b853c8b323a3fc87~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_c8bfc20df82247e9b853c8b323a3fc87~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c8bfc20df82247e9b853c8b323a3fc87~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-vase-iconique-en-metal-couleur-or",
    "title": "Location vase iconique en métal couleur or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 10,
    "unit": "pièce",
    "storage_path": "mdecor/location-vase-iconique-en-metal-couleur-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_070b8144928b42ae8e54479286784ead~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_070b8144928b42ae8e54479286784ead~mv2.jpg",
    "sort_order": 86,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_070b8144928b42ae8e54479286784ead~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_070b8144928b42ae8e54479286784ead~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_070b8144928b42ae8e54479286784ead~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_070b8144928b42ae8e54479286784ead~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-centre-de-table-calypso",
    "title": "Location centre de table calypso",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 20,
    "unit": "pièce",
    "storage_path": "mdecor/location-centre-de-table-calypso",
    "public_url": "https://static.wixstatic.com/media/71bdcb_6d27dc0a077046c2a7e2c9a088c9259c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6d27dc0a077046c2a7e2c9a088c9259c~mv2.jpg",
    "sort_order": 87,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_6d27dc0a077046c2a7e2c9a088c9259c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6d27dc0a077046c2a7e2c9a088c9259c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_6d27dc0a077046c2a7e2c9a088c9259c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_6d27dc0a077046c2a7e2c9a088c9259c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-centre-de-table-matrix-or",
    "title": "Location centre de table matrix or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-centre-de-table-matrix-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_2612d6ff895c4343b3d8b39e977f3e80~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2612d6ff895c4343b3d8b39e977f3e80~mv2.jpg",
    "sort_order": 88,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_2612d6ff895c4343b3d8b39e977f3e80~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2612d6ff895c4343b3d8b39e977f3e80~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_2612d6ff895c4343b3d8b39e977f3e80~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_2612d6ff895c4343b3d8b39e977f3e80~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-centre-de-table-cercle-or-60-cm",
    "title": "Location centre de table cercle or 60 cm",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-centre-de-table-cercle-or-60-cm",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8a246672430d46b8a51e00ca75524570~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8a246672430d46b8a51e00ca75524570~mv2.jpg",
    "sort_order": 89,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8a246672430d46b8a51e00ca75524570~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8a246672430d46b8a51e00ca75524570~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8a246672430d46b8a51e00ca75524570~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8a246672430d46b8a51e00ca75524570~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-centre-de-table-contour-or",
    "title": "Location centre de table contour or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-centre-de-table-contour-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_64f8c94f43664c99913c35b5d882a4f5~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_64f8c94f43664c99913c35b5d882a4f5~mv2.png",
    "sort_order": 90,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_64f8c94f43664c99913c35b5d882a4f5~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_64f8c94f43664c99913c35b5d882a4f5~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_64f8c94f43664c99913c35b5d882a4f5~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_64f8c94f43664c99913c35b5d882a4f5~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-chandelier-baroque",
    "title": "Location chandelier baroque",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-chandelier-baroque",
    "public_url": "https://static.wixstatic.com/media/71bdcb_3377b9f5f79a406a93116e2582705a59~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3377b9f5f79a406a93116e2582705a59~mv2.png",
    "sort_order": 91,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_3377b9f5f79a406a93116e2582705a59~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3377b9f5f79a406a93116e2582705a59~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_3377b9f5f79a406a93116e2582705a59~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_3377b9f5f79a406a93116e2582705a59~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-centre-de-table-lisa",
    "title": "Location centre de table Lisa",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 10,
    "unit": "pièce",
    "storage_path": "mdecor/location-centre-de-table-lisa",
    "public_url": "https://static.wixstatic.com/media/71bdcb_adadf04e2b054c9a95ceceae40b0680b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_adadf04e2b054c9a95ceceae40b0680b~mv2.jpg",
    "sort_order": 92,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_adadf04e2b054c9a95ceceae40b0680b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_adadf04e2b054c9a95ceceae40b0680b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_adadf04e2b054c9a95ceceae40b0680b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_adadf04e2b054c9a95ceceae40b0680b~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-centre-de-table-eliot-or",
    "title": "Location centre de table Eliot or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-centre-de-table-eliot-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_269a95da4f754587ace5bb203d07360c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_269a95da4f754587ace5bb203d07360c~mv2.jpg",
    "sort_order": 93,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_269a95da4f754587ace5bb203d07360c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_269a95da4f754587ace5bb203d07360c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_269a95da4f754587ace5bb203d07360c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_269a95da4f754587ace5bb203d07360c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-chandelier-5-branches-or",
    "title": "Location chandelier 5 branches or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Centres de table",
    "price": 15,
    "unit": "pièce",
    "storage_path": "mdecor/location-chandelier-5-branches-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f5bb307acaa2427689779dd2d3428b5c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f5bb307acaa2427689779dd2d3428b5c~mv2.jpg",
    "sort_order": 94,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f5bb307acaa2427689779dd2d3428b5c~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f5bb307acaa2427689779dd2d3428b5c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_f5bb307acaa2427689779dd2d3428b5c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f5bb307acaa2427689779dd2d3428b5c~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-podium-lumineux-fleuri-en-blanc",
    "title": "Location podium lumineux fleuri en blanc",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 1200,
    "unit": "location",
    "storage_path": "mdecor/location-podium-lumineux-fleuri-en-blanc",
    "public_url": "https://static.wixstatic.com/media/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png",
    "sort_order": 95,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_46af01eb49fc45c5b22c5bbd4591ad8a~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_46af01eb49fc45c5b22c5bbd4591ad8a~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_0647fcff2e43478dac70323a614f7954~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_0647fcff2e43478dac70323a614f7954~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_587bae411a8c493c8f1bf622f01471bf~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_587bae411a8c493c8f1bf622f01471bf~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-podium-lumineux-fleuri-en-rose",
    "title": "Location podium lumineux fleuri en rose",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 1200,
    "unit": "location",
    "storage_path": "mdecor/location-podium-lumineux-fleuri-en-rose",
    "public_url": "https://static.wixstatic.com/media/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png",
    "sort_order": 96,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_85a703aebbfb488aa190e357af9bac88~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_85a703aebbfb488aa190e357af9bac88~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_c0e8f26b39e24334bd86079f604b99b8~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c0e8f26b39e24334bd86079f604b99b8~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_cd07f4ef5e1142daa492a5d993341a0e~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cd07f4ef5e1142daa492a5d993341a0e~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-podium-lumineux",
    "title": "Location podium lumineux",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Éclairage & Néons",
    "price": 500,
    "unit": "location",
    "storage_path": "mdecor/location-podium-lumineux",
    "public_url": "https://static.wixstatic.com/media/71bdcb_16f5adb56c2942158414bd69961a4126~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_16f5adb56c2942158414bd69961a4126~mv2.png",
    "sort_order": 97,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_16f5adb56c2942158414bd69961a4126~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_16f5adb56c2942158414bd69961a4126~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_16f5adb56c2942158414bd69961a4126~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_16f5adb56c2942158414bd69961a4126~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_83d97786dc8e410db21a777e0722ef89~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_83d97786dc8e410db21a777e0722ef89~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_d9d3886be4a04e6b84a5b1ac6fca7b68~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_d9d3886be4a04e6b84a5b1ac6fca7b68~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_812cfd1faa3143049d98808d331931f9~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_812cfd1faa3143049d98808d331931f9~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_681db030c4df4e71a85c99b66ba6767b~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_681db030c4df4e71a85c99b66ba6767b~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-boheme",
    "title": "Location composition florale bohème",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-boheme",
    "public_url": "https://static.wixstatic.com/media/71bdcb_76f8e298672c4b9883b7f0e80b2bba6a~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_76f8e298672c4b9883b7f0e80b2bba6a~mv2.jpg",
    "sort_order": 98,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_76f8e298672c4b9883b7f0e80b2bba6a~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_76f8e298672c4b9883b7f0e80b2bba6a~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_76f8e298672c4b9883b7f0e80b2bba6a~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_76f8e298672c4b9883b7f0e80b2bba6a~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-mixte-mauve",
    "title": "Location composition florale mixte mauve",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 18,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-mixte-mauve",
    "public_url": "https://static.wixstatic.com/media/71bdcb_5408ac93fcd840328720a69db98bb174~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5408ac93fcd840328720a69db98bb174~mv2.jpg",
    "sort_order": 99,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_5408ac93fcd840328720a69db98bb174~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5408ac93fcd840328720a69db98bb174~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_5408ac93fcd840328720a69db98bb174~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_5408ac93fcd840328720a69db98bb174~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-fofia",
    "title": "Location composition florale Fofia",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 25,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-fofia",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f47dc4de5558445db9151d67ae8430d8~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f47dc4de5558445db9151d67ae8430d8~mv2.png",
    "sort_order": 100,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f47dc4de5558445db9151d67ae8430d8~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f47dc4de5558445db9151d67ae8430d8~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f47dc4de5558445db9151d67ae8430d8~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f47dc4de5558445db9151d67ae8430d8~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-jade",
    "title": "Location composition florale Jade",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-jade",
    "public_url": "https://static.wixstatic.com/media/71bdcb_7789f5ba368b477c8f6387585bd6e30e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_7789f5ba368b477c8f6387585bd6e30e~mv2.jpg",
    "sort_order": 101,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_7789f5ba368b477c8f6387585bd6e30e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_7789f5ba368b477c8f6387585bd6e30e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_7789f5ba368b477c8f6387585bd6e30e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_7789f5ba368b477c8f6387585bd6e30e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-mixte-rose",
    "title": "Location composition florale mixte rose",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 18,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-mixte-rose",
    "public_url": "https://static.wixstatic.com/media/71bdcb_68b1b693528c481992dcfeb994acd0d4~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_68b1b693528c481992dcfeb994acd0d4~mv2.jpg",
    "sort_order": 102,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_68b1b693528c481992dcfeb994acd0d4~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_68b1b693528c481992dcfeb994acd0d4~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_68b1b693528c481992dcfeb994acd0d4~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_68b1b693528c481992dcfeb994acd0d4~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-rosalie",
    "title": "Location composition florale Rosalie",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-rosalie",
    "public_url": "https://static.wixstatic.com/media/71bdcb_391f2a01e42f4d2a9d5173f59da67313~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_391f2a01e42f4d2a9d5173f59da67313~mv2.jpg",
    "sort_order": 103,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_391f2a01e42f4d2a9d5173f59da67313~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_391f2a01e42f4d2a9d5173f59da67313~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_391f2a01e42f4d2a9d5173f59da67313~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_391f2a01e42f4d2a9d5173f59da67313~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-romeo",
    "title": "Location composition florale Romeo",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-romeo",
    "public_url": "https://static.wixstatic.com/media/71bdcb_740d9dd9fc254225ae2971d33d726a72~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_740d9dd9fc254225ae2971d33d726a72~mv2.png",
    "sort_order": 104,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_740d9dd9fc254225ae2971d33d726a72~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_740d9dd9fc254225ae2971d33d726a72~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_740d9dd9fc254225ae2971d33d726a72~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_740d9dd9fc254225ae2971d33d726a72~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-composition-florale-lilas",
    "title": "Location composition florale lilas",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-composition-florale-lilas",
    "public_url": "https://static.wixstatic.com/media/71bdcb_3906082364a44381a557aae14f196f99~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3906082364a44381a557aae14f196f99~mv2.png",
    "sort_order": 105,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_3906082364a44381a557aae14f196f99~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3906082364a44381a557aae14f196f99~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_3906082364a44381a557aae14f196f99~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_3906082364a44381a557aae14f196f99~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-pampas-1m",
    "title": "Location chemin de pampas 1M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 25,
    "unit": "pièce",
    "storage_path": "mdecor/location-chemin-de-pampas-1m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_dd111aa1f9cc4145b05ea14bae4bb649~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_dd111aa1f9cc4145b05ea14bae4bb649~mv2.jpg",
    "sort_order": 106,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_dd111aa1f9cc4145b05ea14bae4bb649~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_dd111aa1f9cc4145b05ea14bae4bb649~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_dd111aa1f9cc4145b05ea14bae4bb649~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_dd111aa1f9cc4145b05ea14bae4bb649~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-fleurs-rosalie-1m",
    "title": "Location chemin de fleurs Rosalie 1M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 20,
    "unit": "pièce",
    "storage_path": "mdecor/location-chemin-de-fleurs-rosalie-1m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
    "sort_order": 107,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cd9056994ee4419ca465564d83893264~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-fleurs-jade-1m",
    "title": "Location chemin de fleurs Jade 1M",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 20,
    "unit": "pièce",
    "storage_path": "mdecor/location-chemin-de-fleurs-jade-1m",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
    "sort_order": 108,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_c9a14326b523418fad3a8b8e16f721cd~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_587bae411a8c493c8f1bf622f01471bf~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_587bae411a8c493c8f1bf622f01471bf~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_0647fcff2e43478dac70323a614f7954~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_0647fcff2e43478dac70323a614f7954~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-banc-or-amp-blanc",
    "title": "Location banc : Or &amp; Blanc",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-banc-or-amp-blanc",
    "public_url": "https://static.wixstatic.com/media/71bdcb_75e02f3320384f388021e09c28e6a63b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_75e02f3320384f388021e09c28e6a63b~mv2.jpg",
    "sort_order": 109,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_75e02f3320384f388021e09c28e6a63b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_75e02f3320384f388021e09c28e6a63b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_75e02f3320384f388021e09c28e6a63b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_75e02f3320384f388021e09c28e6a63b~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-banc-noir",
    "title": "Location banc noir",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 30,
    "unit": "pièce",
    "storage_path": "mdecor/location-banc-noir",
    "public_url": "https://static.wixstatic.com/media/71bdcb_6a66950dc8284909a3b694f227581e32~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6a66950dc8284909a3b694f227581e32~mv2.jpg",
    "sort_order": 110,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_6a66950dc8284909a3b694f227581e32~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_6a66950dc8284909a3b694f227581e32~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_6a66950dc8284909a3b694f227581e32~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_6a66950dc8284909a3b694f227581e32~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-siege-emanuelle",
    "title": "Location siège Emanuelle",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 75,
    "unit": "pièce",
    "storage_path": "mdecor/location-siege-emanuelle",
    "public_url": "https://static.wixstatic.com/media/71bdcb_cb7e4b69a4ec4903ad21f33307003f64~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_cb7e4b69a4ec4903ad21f33307003f64~mv2.png",
    "sort_order": 111,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_cb7e4b69a4ec4903ad21f33307003f64~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_cb7e4b69a4ec4903ad21f33307003f64~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_cb7e4b69a4ec4903ad21f33307003f64~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cb7e4b69a4ec4903ad21f33307003f64~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-banquette-matrix-noire",
    "title": "Location banquette Matrix noire",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 180,
    "unit": "banquette",
    "storage_path": "mdecor/location-banquette-matrix-noire",
    "public_url": "https://static.wixstatic.com/media/71bdcb_17c46d71b9b64133ab7fad9d34decdad~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_17c46d71b9b64133ab7fad9d34decdad~mv2.jpg",
    "sort_order": 112,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_17c46d71b9b64133ab7fad9d34decdad~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_17c46d71b9b64133ab7fad9d34decdad~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_17c46d71b9b64133ab7fad9d34decdad~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_17c46d71b9b64133ab7fad9d34decdad~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-banquette-anastasia",
    "title": "Location banquette Anastasia",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 230,
    "unit": "banquette",
    "storage_path": "mdecor/location-banquette-anastasia",
    "public_url": "https://static.wixstatic.com/media/71bdcb_a7db4422c71b4078a88a86e0320e0998~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a7db4422c71b4078a88a86e0320e0998~mv2.png",
    "sort_order": 113,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_a7db4422c71b4078a88a86e0320e0998~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_a7db4422c71b4078a88a86e0320e0998~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_a7db4422c71b4078a88a86e0320e0998~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_a7db4422c71b4078a88a86e0320e0998~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-banquette-eliot",
    "title": "Location banquette Eliot",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 120,
    "unit": "banquette",
    "storage_path": "mdecor/location-banquette-eliot",
    "public_url": "https://static.wixstatic.com/media/71bdcb_3923e1b557184061a7761449a5740fed~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3923e1b557184061a7761449a5740fed~mv2.png",
    "sort_order": 114,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_3923e1b557184061a7761449a5740fed~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_3923e1b557184061a7761449a5740fed~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_3923e1b557184061a7761449a5740fed~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_3923e1b557184061a7761449a5740fed~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_37cc01c63e794404ada4cbc7c02868c0~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_37cc01c63e794404ada4cbc7c02868c0~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_ec9be61156b64c849ce4a3dc15d741fa~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ec9be61156b64c849ce4a3dc15d741fa~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-banquette-julia",
    "title": "Location banquette Julia",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 250,
    "unit": "banquette",
    "storage_path": "mdecor/location-banquette-julia",
    "public_url": "https://static.wixstatic.com/media/71bdcb_95144170d215481a845b3bde2964dec1~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_95144170d215481a845b3bde2964dec1~mv2.png",
    "sort_order": 115,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_95144170d215481a845b3bde2964dec1~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_95144170d215481a845b3bde2964dec1~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_95144170d215481a845b3bde2964dec1~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_95144170d215481a845b3bde2964dec1~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-banquette-dubai-3m40",
    "title": "Location banquette Dubai 3M40",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Banquettes & Lounge",
    "price": 350,
    "unit": "banquette",
    "storage_path": "mdecor/location-banquette-dubai-3m40",
    "public_url": "https://static.wixstatic.com/media/71bdcb_93b7f33da8db4521b2466673bb9ef1c4~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_93b7f33da8db4521b2466673bb9ef1c4~mv2.png",
    "sort_order": 116,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_93b7f33da8db4521b2466673bb9ef1c4~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_93b7f33da8db4521b2466673bb9ef1c4~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_93b7f33da8db4521b2466673bb9ef1c4~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_93b7f33da8db4521b2466673bb9ef1c4~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-fleurs-rosalie-pour-candy-bar",
    "title": "Location chemin de fleurs Rosalie pour Candy Bar",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 20,
    "unit": "jour",
    "storage_path": "mdecor/location-chemin-de-fleurs-rosalie-pour-candy-bar",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
    "sort_order": 117,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-fleurs-jade-pour-candy-bar",
    "title": "Location chemin de fleurs Jade pour Candy Bar",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 20,
    "unit": "jour",
    "storage_path": "mdecor/location-chemin-de-fleurs-jade-pour-candy-bar",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
    "sort_order": 118,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-candy-bar-bois-neutre",
    "title": "Location Candy Bar bois neutre",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 50,
    "unit": "jour",
    "storage_path": "mdecor/location-candy-bar-bois-neutre",
    "public_url": "https://static.wixstatic.com/media/71bdcb_1db20e33f1404d3d8d90819ba1132724~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1db20e33f1404d3d8d90819ba1132724~mv2.png",
    "sort_order": 119,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_1db20e33f1404d3d8d90819ba1132724~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1db20e33f1404d3d8d90819ba1132724~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_1db20e33f1404d3d8d90819ba1132724~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_1db20e33f1404d3d8d90819ba1132724~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-candy-bar-bois-blanc",
    "title": "Location Candy Bar bois blanc",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 50,
    "unit": "jour",
    "storage_path": "mdecor/location-candy-bar-bois-blanc",
    "public_url": "https://static.wixstatic.com/media/71bdcb_259bf8a57d52418ebdbb7decfa97a9ce~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_259bf8a57d52418ebdbb7decfa97a9ce~mv2.jpg",
    "sort_order": 120,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_259bf8a57d52418ebdbb7decfa97a9ce~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_259bf8a57d52418ebdbb7decfa97a9ce~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_259bf8a57d52418ebdbb7decfa97a9ce~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_259bf8a57d52418ebdbb7decfa97a9ce~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-support-a-gateaux-aerien",
    "title": "Location support à gâteaux ( Aérien )",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 250,
    "unit": "pièce",
    "storage_path": "mdecor/location-support-a-gateaux-aerien",
    "public_url": "https://static.wixstatic.com/media/71bdcb_61a3c171a3a14966bb5f3059ad464d12~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_61a3c171a3a14966bb5f3059ad464d12~mv2.png",
    "sort_order": 121,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_61a3c171a3a14966bb5f3059ad464d12~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_61a3c171a3a14966bb5f3059ad464d12~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_61a3c171a3a14966bb5f3059ad464d12~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_61a3c171a3a14966bb5f3059ad464d12~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-cabine-noire-non-garnie",
    "title": "Location cabine noire non garnie",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 250,
    "unit": "pièce",
    "storage_path": "mdecor/location-cabine-noire-non-garnie",
    "public_url": "https://static.wixstatic.com/media/71bdcb_545a39c3ed394ed98301b18fd0447598~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_545a39c3ed394ed98301b18fd0447598~mv2.png",
    "sort_order": 122,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_545a39c3ed394ed98301b18fd0447598~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_545a39c3ed394ed98301b18fd0447598~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_545a39c3ed394ed98301b18fd0447598~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_545a39c3ed394ed98301b18fd0447598~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-cabine-mots-d-amour",
    "title": "Location cabine mots d'amour",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 400,
    "unit": "pièce",
    "storage_path": "mdecor/location-cabine-mots-d-amour",
    "public_url": "https://static.wixstatic.com/media/71bdcb_0eebf64d212f44068a70fb4c553afdb2~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_0eebf64d212f44068a70fb4c553afdb2~mv2.png",
    "sort_order": 123,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_0eebf64d212f44068a70fb4c553afdb2~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_0eebf64d212f44068a70fb4c553afdb2~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-porte-du-paradis-blanche-nue",
    "title": "Location porte du paradis blanche nue",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 250,
    "unit": "location",
    "storage_path": "mdecor/location-porte-du-paradis-blanche-nue",
    "public_url": "https://static.wixstatic.com/media/71bdcb_2d9e76296c9b4b9b9fdadf118bd264e8~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2d9e76296c9b4b9b9fdadf118bd264e8~mv2.jpg",
    "sort_order": 124,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_2d9e76296c9b4b9b9fdadf118bd264e8~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2d9e76296c9b4b9b9fdadf118bd264e8~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_2d9e76296c9b4b9b9fdadf118bd264e8~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_2d9e76296c9b4b9b9fdadf118bd264e8~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-porte-du-paradis-or-nue",
    "title": "Location porte du paradis or nue",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 250,
    "unit": "location",
    "storage_path": "mdecor/location-porte-du-paradis-or-nue",
    "public_url": "https://static.wixstatic.com/media/71bdcb_ee48b3ad64314671821a4eb0292392a7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ee48b3ad64314671821a4eb0292392a7~mv2.jpg",
    "sort_order": 125,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_ee48b3ad64314671821a4eb0292392a7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ee48b3ad64314671821a4eb0292392a7~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_ee48b3ad64314671821a4eb0292392a7~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ee48b3ad64314671821a4eb0292392a7~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-porte-du-paradis-noire-nue",
    "title": "Location porte du paradis noire nue",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 250,
    "unit": "location",
    "storage_path": "mdecor/location-porte-du-paradis-noire-nue",
    "public_url": "https://static.wixstatic.com/media/71bdcb_1ca8160d7cf44b65b3a7753ca92f9289~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1ca8160d7cf44b65b3a7753ca92f9289~mv2.jpg",
    "sort_order": 126,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_1ca8160d7cf44b65b3a7753ca92f9289~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1ca8160d7cf44b65b3a7753ca92f9289~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_1ca8160d7cf44b65b3a7753ca92f9289~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_1ca8160d7cf44b65b3a7753ca92f9289~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-fleurs-rosalie-pour-vos-portails",
    "title": "Location chemin de fleurs Rosalie pour vos portails",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 20,
    "unit": "pièce",
    "storage_path": "mdecor/location-chemin-de-fleurs-rosalie-pour-vos-portails",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
    "sort_order": 127,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f33d0e1da30247adae20b5c65962f678~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-chemin-de-fleurs-jade-pour-vos-portails",
    "title": "Location chemin de fleurs Jade pour vos portails",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Compositions florales",
    "price": 20,
    "unit": "pièce",
    "storage_path": "mdecor/location-chemin-de-fleurs-jade-pour-vos-portails",
    "public_url": "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
    "sort_order": 128,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_600,h_600,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png",
      "https://static.wixstatic.com/media/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f4340579f5b0431284d33b3c4403a236~mv2.png"
    ]
  },
  {
    "id": "mdecor-location-support-lustre",
    "title": "Location support + lustre",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Candy Bar & Présentoirs",
    "price": 85,
    "unit": "pièce",
    "storage_path": "mdecor/location-support-lustre",
    "public_url": "https://static.wixstatic.com/media/71bdcb_0d9bb6d067f94e108044507493b3558b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_0d9bb6d067f94e108044507493b3558b~mv2.jpg",
    "sort_order": 129,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_0d9bb6d067f94e108044507493b3558b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_0d9bb6d067f94e108044507493b3558b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_0d9bb6d067f94e108044507493b3558b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_0d9bb6d067f94e108044507493b3558b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_f555d8d88e6a416295bbad5b0f09b02c~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_f555d8d88e6a416295bbad5b0f09b02c~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_446add2f8e144aa984861643f1df20d6~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_865fa15962b849bfbdb055ecca29952d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_865fa15962b849bfbdb055ecca29952d~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-backdrop-sequin-cameleon",
    "title": "Location backdrop Sequin Caméléon",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 130,
    "unit": "pièce",
    "storage_path": "mdecor/location-backdrop-sequin-cameleon",
    "public_url": "https://static.wixstatic.com/media/71bdcb_799dfc3d7c474a6aa1b6ce583d159024~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_799dfc3d7c474a6aa1b6ce583d159024~mv2.jpg",
    "sort_order": 130,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_799dfc3d7c474a6aa1b6ce583d159024~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_799dfc3d7c474a6aa1b6ce583d159024~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_799dfc3d7c474a6aa1b6ce583d159024~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_799dfc3d7c474a6aa1b6ce583d159024~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-backdrop-sequin-rose-gold",
    "title": "Location backdrop Sequin Rose Gold",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 130,
    "unit": "pièce",
    "storage_path": "mdecor/location-backdrop-sequin-rose-gold",
    "public_url": "https://static.wixstatic.com/media/71bdcb_05669736f05940169642f93b882c6bd3~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_05669736f05940169642f93b882c6bd3~mv2.jpg",
    "sort_order": 131,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_05669736f05940169642f93b882c6bd3~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_05669736f05940169642f93b882c6bd3~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_05669736f05940169642f93b882c6bd3~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_05669736f05940169642f93b882c6bd3~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-backdrop-sequin-argente",
    "title": "Location backdrop Sequin Argenté",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 130,
    "unit": "pièce",
    "storage_path": "mdecor/location-backdrop-sequin-argente",
    "public_url": "https://static.wixstatic.com/media/71bdcb_36c3f7fe97d84537b8ddc7d643720273~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_36c3f7fe97d84537b8ddc7d643720273~mv2.jpg",
    "sort_order": 132,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_36c3f7fe97d84537b8ddc7d643720273~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_36c3f7fe97d84537b8ddc7d643720273~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_36c3f7fe97d84537b8ddc7d643720273~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_36c3f7fe97d84537b8ddc7d643720273~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-backdrop-sequin-or",
    "title": "Location backdrop Sequin Or",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Arches & Décors",
    "price": 130,
    "unit": "pièce",
    "storage_path": "mdecor/location-backdrop-sequin-or",
    "public_url": "https://static.wixstatic.com/media/71bdcb_8e369c5671a74b2e9fb6d36976484539~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8e369c5671a74b2e9fb6d36976484539~mv2.jpg",
    "sort_order": 133,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_8e369c5671a74b2e9fb6d36976484539~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8e369c5671a74b2e9fb6d36976484539~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_8e369c5671a74b2e9fb6d36976484539~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_8e369c5671a74b2e9fb6d36976484539~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_cdc6be9e644542c6a98e107232e49f4e~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-corde-rouge",
    "title": "Location corde rouge",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Potelets VIP",
    "price": 8,
    "unit": "corde",
    "storage_path": "mdecor/location-corde-rouge",
    "public_url": "https://static.wixstatic.com/media/71bdcb_e872b728a328477898566b8864092f0b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_e872b728a328477898566b8864092f0b~mv2.jpg",
    "sort_order": 134,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_e872b728a328477898566b8864092f0b~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_e872b728a328477898566b8864092f0b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_e872b728a328477898566b8864092f0b~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_e872b728a328477898566b8864092f0b~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_dad4efe5aa3a483dac2f88aa20a69bcd~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_dad4efe5aa3a483dac2f88aa20a69bcd~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-corde-blanche",
    "title": "Location corde blanche",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Potelets VIP",
    "price": 8,
    "unit": "corde",
    "storage_path": "mdecor/location-corde-blanche",
    "public_url": "https://static.wixstatic.com/media/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg",
    "sort_order": 135,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-potelet-argente-corde-blanche",
    "title": "Location potelet argenté+ corde blanche",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Potelets VIP",
    "price": 15,
    "unit": "paire",
    "storage_path": "mdecor/location-potelet-argente-corde-blanche",
    "public_url": "https://static.wixstatic.com/media/71bdcb_1109c447e476459c8a2abe88f30df69e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1109c447e476459c8a2abe88f30df69e~mv2.jpg",
    "sort_order": 136,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_1109c447e476459c8a2abe88f30df69e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_1109c447e476459c8a2abe88f30df69e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_1109c447e476459c8a2abe88f30df69e~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_1109c447e476459c8a2abe88f30df69e~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_ffcc13a9d9dc422bbb7d43b174a85d86~mv2.jpg"
    ]
  },
  {
    "id": "mdecor-location-potelet-or-corde-rouge",
    "title": "Location potelet or + corde rouge",
    "description": "Pièce de location haut de gamme sélectionnée par Nguenda Event pour vos réceptions.",
    "category": "Potelets VIP",
    "price": 15,
    "unit": "paire",
    "storage_path": "mdecor/location-potelet-or-corde-rouge",
    "public_url": "https://static.wixstatic.com/media/71bdcb_fc54e5fc09e64745b15c6398e0a442a9~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_fc54e5fc09e64745b15c6398e0a442a9~mv2.jpg",
    "sort_order": 137,
    "is_published": true,
    "is_featured": false,
    "images": [
      "https://static.wixstatic.com/media/71bdcb_fc54e5fc09e64745b15c6398e0a442a9~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_fc54e5fc09e64745b15c6398e0a442a9~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_fc54e5fc09e64745b15c6398e0a442a9~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_fc54e5fc09e64745b15c6398e0a442a9~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_db2de70b88674b1db0c26c4218f0d09d~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_db2de70b88674b1db0c26c4218f0d09d~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_433270ee8bc04c06a0981590e2250ceb~mv2.jpg/v1/fill/w_900,h_900,al_c,q_85/71bdcb_433270ee8bc04c06a0981590e2250ceb~mv2.jpg",
      "https://static.wixstatic.com/media/71bdcb_b8226c46c53647b4bae9f26f302f2572~mv2.png/v1/fill/w_900,h_900,al_c,q_85/71bdcb_b8226c46c53647b4bae9f26f302f2572~mv2.png"
    ]
  }
];

const RECT_NAPPE_COLORS: { slug: string; name: string; image: string }[] = [
  { slug: "prune", name: "prune", image: "https://static.wixstatic.com/media/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_df2d1d58e56a467e9f660e3bcdd46bdf~mv2.jpg" },
  { slug: "rose-tendre", name: "rose tendre", image: "https://static.wixstatic.com/media/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_2720c60da06141c0a25436857eacdf52~mv2.jpg" },
  { slug: "vert-emeraude", name: "vert émeraude", image: "https://static.wixstatic.com/media/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9edeeac800dc43df9f84828f82992762~mv2.jpg" },
  { slug: "bordeaux", name: "bordeaux", image: "https://static.wixstatic.com/media/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_5f336815e5f248ca82411ab8e51b3c8e~mv2.jpg" },
  { slug: "ivoire", name: "ivoire", image: "https://static.wixstatic.com/media/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_56ffdc677f494a19bfc6cc2d6369547e~mv2.jpg" },
  { slug: "bleu-ciel", name: "bleu ciel", image: "https://static.wixstatic.com/media/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_75f3b79b5f71469fa8cbc4ca4b64fc65~mv2.jpg" },
  { slug: "bleu-marine", name: "bleu marine", image: "https://static.wixstatic.com/media/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_9652e130bf4946d681aa196fdb07a0c7~mv2.jpg" },
  { slug: "noire", name: "noire", image: "https://static.wixstatic.com/media/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_8654af8b374f46038117af6db37a359e~mv2.jpg" },
  { slug: "vert-sauge", name: "vert sauge", image: "https://static.wixstatic.com/media/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg/v1/fill/w_600,h_600,al_c,q_85/71bdcb_00e7309fd0fa4c419257e7ba782650c1~mv2.jpg" },
];

const rectangularNappes: RentalProduct[] = RECT_NAPPE_COLORS.map((color, index) => ({
  id: `mdecor-location-nappe-rectangulaire-${color.slug}-240-x175cm`,
  title: `Location nappe rectangulaire ${color.name} 240 X175CM`,
  description: "Nappe rectangulaire 240 × 175 cm, proposée dans le même nuancier que les nappes rondes.",
  category: "Nappage & Textile",
  price: 10,
  unit: "nappe",
  storage_path: `mdecor/location-nappe-rectangulaire-${color.slug}-240-x175cm`,
  public_url: color.image,
  sort_order: 138 + index,
  is_published: true,
  is_featured: false,
  images: [color.image],
}));

const panneauxProducts: RentalProduct[] = [
  {
    id: "local-panneau-bienvenue",
    title: "Location panneau de bienvenue personnalisé",
    description: "Panneau d’accueil à vos couleurs, avec le prénom ou le message de la célébration.",
    category: "Panneaux, chiffres & lettres",
    price: 0,
    unit: "pièce",
    storage_path: "seed/photo_galerie.jpg",
    public_url: "/images/photo_galerie.jpg",
    sort_order: 200,
    is_published: true,
    is_featured: true,
    images: ["/images/photo_galerie.jpg", "/images/photo_galerie3.jpg"],
  },
  {
    id: "local-panneau-decoration",
    title: "Location panneau de décoration",
    description: "Panneau ou fond de décoration pour l’entrée, la cérémonie ou le coin photo.",
    category: "Panneaux, chiffres & lettres",
    price: 0,
    unit: "pièce",
    storage_path: "seed/photo_galerie3.jpg",
    public_url: "/images/photo_galerie3.jpg",
    sort_order: 201,
    is_published: true,
    is_featured: false,
    images: ["/images/photo_galerie3.jpg", "/images/photo_galerie.jpg"],
  },
  {
    id: "local-lettres-geantes",
    title: "Location lettres géantes lumineuses",
    description: "Lettres géantes lumineuses ou garnies pour un prénom, des initiales ou un mot.",
    category: "Panneaux, chiffres & lettres",
    price: 45,
    unit: "pièce",
    storage_path: "seed/chiffre_one.jpg",
    public_url: "/images/chiffre_one.jpg",
    sort_order: 203,
    is_published: true,
    is_featured: false,
    images: ["/images/chiffre_one.jpg"],
  },
];

fallbackCatalogProducts.push(...rectangularNappes, ...panneauxProducts);
