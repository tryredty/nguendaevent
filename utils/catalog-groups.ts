import type { RentalProduct } from "@/types/product";

/** Aucun stock chiffré dans les données : plafond de saisie pour les commandes volumineuses. */
export const QTY_MIN = 1;
export const QTY_MAX = 500;
export const CATALOG_PAGE_SIZE = 8;

export type CatalogVariant = {
  product: RentalProduct;
  colorName: string | null;
  colorHex: string | null;
  sizeLabel: string | null;
  useLabel: string | null;
};

export type CatalogGroup = {
  id: string;
  sectionId: string;
  title: string;
  subcategory: string | null;
  variants: CatalogVariant[];
  /** Tailles d’un même article quand le titre les réunit (ex. Ø 150/180). */
  splitSizes: string[] | null;
  capacity: string | null;
  note: string | null;
};

const COLORS: { name: string; hex: string; test: RegExp }[] = [
  { name: "Rose tendre", hex: "#f3c1cb", test: /rose\s+tendre/i },
  { name: "Vert émeraude", hex: "#0e7a56", test: /vert\s+[eé]meraude/i },
  { name: "Vert sauge", hex: "#9caf88", test: /vert\s+sauge/i },
  { name: "Bleu ciel", hex: "#8ecae6", test: /bleu\s+ciel/i },
  { name: "Bleu marine", hex: "#1d3557", test: /bleu\s+marine/i },
  { name: "Bleue rétine", hex: "#3d6f9a", test: /bleue?\s+r[eé]tine/i },
  { name: "Terre cuite", hex: "#c4784a", test: /terre\s+cuite/i },
  { name: "Rose gold", hex: "#b76e79", test: /rose\s+gold/i },
  { name: "Or & transparent", hex: "#e7d7a8", test: /or\s*&\s*transparent/i },
  { name: "Or & blanc", hex: "#f0e6c8", test: /or\s*&\s*blanc/i },
  { name: "Bordeaux", hex: "#7a1f33", test: /bordeaux/i },
  { name: "Ivoire", hex: "#f3ead7", test: /ivoire/i },
  { name: "Prune", hex: "#5c2d4a", test: /prune/i },
  { name: "Nude", hex: "#e4cbb8", test: /nude/i },
  { name: "Caméléon", hex: "#b7a48a", test: /cam[eé]l[eé]on/i },
  { name: "Plexi transparent", hex: "#d5e6ee", test: /plexi(?:\s+transparent)?/i },
  { name: "Gris", hex: "#8d8d8d", test: /\bgrise?\b/i },
  { name: "Rouge", hex: "#c0392b", test: /\brouge\b/i },
  { name: "Noir", hex: "#2a2a2a", test: /\bnoire?\b/i },
  { name: "Blanc", hex: "#f7f7f5", test: /\bblanche?\b/i },
  { name: "Rose", hex: "#e7a0b4", test: /\brose\b/i },
  { name: "Mauve", hex: "#b497bd", test: /\bmauve\b/i },
  { name: "Lilas", hex: "#c8a2c8", test: /\blilas\b/i },
  { name: "Or", hex: "#c6a15b", test: /\bor\b/i },
];

export const COLOR_PRESETS = COLORS.map(({ name, hex }) => ({ name, hex }));

export function decodeTitle(title: string) {
  return title
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stripLocationPrefix(title: string) {
  const cleaned = decodeTitle(title).replace(/^location\s+(de\s+|d['’]\s*)?/i, "");
  if (!cleaned) return decodeTitle(title);
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function clampQty(value: number) {
  if (!Number.isFinite(value)) return QTY_MIN;
  return Math.min(QTY_MAX, Math.max(QTY_MIN, Math.round(value)));
}

export function formatTariff(price: number | null | undefined, unit?: string | null) {
  if (price == null || price <= 0) {
    return { amount: "Tarif sur devis", suffix: "" };
  }
  const amount = new Intl.NumberFormat("fr-BE", { style: "currency", currency: "EUR" }).format(price);
  const u = (unit || "").trim();
  if (/^jour$/i.test(u)) return { amount, suffix: "par jour" };
  if (/^location$/i.test(u)) return { amount, suffix: "par location" };
  if (u) return { amount, suffix: `/ ${u}` };
  return { amount, suffix: "" };
}

/** Mention d’inclusion uniquement si le titre ou la description le dit. */
export function inclusionNote(product: RentalProduct): string | null {
  const blob = `${decodeTitle(product.title)} ${product.description || ""}`.toLowerCase();
  if (/non garnie|\bnue\b/.test(blob)) {
    return "Le catalogue indique cette pièce comme nue ou non garnie.";
  }
  if (/inclus/.test(blob) && /fleur/.test(blob)) return "Les fleurs sont incluses dans le tarif indiqué.";
  if (/inclus/.test(blob) && /bougie|chandelier/.test(blob)) return "Les bougies sont incluses dans le tarif indiqué.";
  if (/inclus/.test(blob) && /support/.test(blob)) return "Le support est inclus dans le tarif indiqué.";
  return null;
}

export function isGenericDescription(description: string | null | undefined) {
  return /pièce de location haut de gamme sélectionnée/i.test(description || "");
}

function extractColor(title: string) {
  for (const color of COLORS) {
    if (color.test.test(title)) return { name: color.name, hex: color.hex, test: color.test };
  }
  return null;
}

export function suggestVariantFamily(title: string) {
  return prettifyStem(stemOf(decodeTitle(title)));
}

export function inferredVariant(product: Pick<RentalProduct, "title">) {
  const title = decodeTitle(product.title);
  const color = extractColor(title);
  return {
    family: suggestVariantFamily(title),
    colorName: color?.name ?? null,
    colorHex: color?.hex ?? null,
    sizeLabel: extractSize(title),
  };
}

/** Ajoute couleur, taille ou option seulement si le titre ne les contient pas déjà. */
export function titleWithVariant(product: RentalProduct) {
  const base = stripLocationPrefix(product.title).trim();
  const extras = [product.variant_color, product.variant_size, product.variant_option]
    .map((value) => (value || "").trim())
    .filter((label) => label && !base.toLowerCase().includes(label.toLowerCase()));
  return extras.length ? `${base} — ${extras.join(" · ")}` : base;
}

function familyGroupKey(sectionId: string, family: string) {
  const slug = family
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${sectionId}::family::${slug || "article"}`;
}

function explicitColor(name: string | null | undefined, hex: string | null | undefined) {
  const trimmed = (name || "").trim();
  if (!trimmed) return null;
  const known = COLORS.find((color) => color.name.toLowerCase() === trimmed.toLowerCase());
  const customHex = (hex || "").trim();
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(customHex) ? customHex : known?.hex || "#d9d3c7";
  return { name: known?.name || trimmed, hex: safeHex };
}

function extractSize(title: string): string | null {
  const diameter = title.match(/Ø\s*[\d\s./]+\s*cm/i);
  if (diameter && !/150\s*\/\s*180/.test(diameter[0])) return diameter[0].replace(/\s+/g, " ").replace(/cm/i, "cm");
  const rect = title.match(/\d+\s*[x×X]\s*\d+\s*cm/i);
  if (rect) return rect[0].replace(/\s+/g, " ").replace(/[xX]/, "×").replace(/cm/i, "cm");
  const sheet = title.match(/\d+\s*\/\s*\d+\s*cm/i);
  if (sheet) return sheet[0].replace(/\s+/g, "");
  const metric = title.match(/\b\d+(?:[.,]\d+)?\s*(?:cm|cl)\b/i);
  if (metric) return metric[0].replace(/\s+/g, " ");
  const span = title.match(/\b\d+\s*[x×X]\s*\d+\s*m\b/i);
  if (span) return span[0].replace(/\s+/g, " ").toLowerCase();
  const height = title.match(/\b\d+\s*m\s*\d+\b|\b\d+m\d+\b|\b\d+\s*m\b/i);
  if (height) return height[0].replace(/\s+/g, " ");
  if (/\bpetite\b/i.test(title)) return "Petite";
  if (/\bgrande\b/i.test(title)) return "Grande";
  return null;
}

function extractCapacity(description: string | null | undefined) {
  const match = (description || "").match(/(\d+\s*à\s*\d+)\s*convives/i);
  return match ? `${match[1].replace(/\s+/g, " ")} convives` : null;
}

export function splitRoundTableSizes(title: string): string[] | null {
  if (/150\s*\/\s*180/.test(decodeTitle(title))) return ["Ø 150 cm", "Ø 180 cm"];
  return null;
}

function subcategoryFor(sectionId: string, title: string): string | null {
  const t = title.toLowerCase();
  if (sectionId === "centres-table") {
    if (t.includes("chemin")) return "Chemins de fleurs";
    if (t.includes("chandelier") || t.includes("bougeoir")) return "Chandeliers et bougeoirs";
    if (t.includes("vase") || t.includes("support centre")) return "Vases et supports floraux";
    return "Compositions florales";
  }
  if (sectionId === "nappage") {
    if (t.includes("serviette")) return "Serviettes de table";
    if (t.includes("rectang")) return "Nappes rectangulaires";
    return "Nappes rondes";
  }
  if (sectionId === "tables") {
    if (t.includes("mange")) return "Mange-debout";
    if (t.includes("ronde")) return "Tables rondes";
    if (t.includes("rectang") || t.includes("pliante") || t.includes("longue")) return "Tables rectangulaires";
    if (t.includes("luxury") || /\bone\b/i.test(t)) return "Tables d'honneur";
    return "Autres tables";
  }
  if (sectionId === "chaises") {
    if (t.includes("napol")) return "Napoléon";
    if (t.includes("tiffany")) return "Tiffany";
    if (t.includes("trône") || t.includes("trone")) return "Trônes";
    if (t.includes("housse")) return "Housses";
    return "Autres assises";
  }
  if (sectionId === "vaisselle") {
    if (t.includes("verre")) return "Verres";
    if (t.includes("couvert")) return "Couverts";
    if (t.includes("kit")) return "Kits";
    return "Assiettes";
  }
  if (sectionId === "arches") {
    if (t.includes("demi")) return "Demi-arches";
    if (t.includes("cerisier") || t.includes("arbre")) return "Cerisiers";
    if (t.includes("backdrop") || t.includes("sequin")) return "Fonds";
    if (t.includes("porte du paradis") || t.includes("cabine")) return "Structures";
    return "Arches";
  }
  if (sectionId === "rideaux") {
    if (t.includes("kit")) return "Kits";
    if (t.includes("potelet") || t.includes("corde")) return "Potelets";
    return "Rideaux";
  }
  if (sectionId === "lumineuse") {
    if (t.includes("podium")) return "Podiums";
    if (t.includes("chiffre") || t.includes("lettre")) return "Chiffres et lettres";
    return "Néons";
  }
  if (sectionId === "panneaux") {
    if (t.includes("lettre")) return "Lettres géantes";
    if (t.includes("chiffre")) return "Chiffres géants";
    return "Panneaux";
  }
  if (sectionId === "candybar") {
    if (t.includes("bonbon")) return "Bonbonnières";
    if (t.includes("candy")) return "Candy bars";
    return "Présentoirs";
  }
  if (sectionId === "banquettes") {
    if (t.includes("banquette")) return "Banquettes";
    if (t.includes("banc")) return "Bancs";
    return "Lounge";
  }
  if (sectionId === "autres-accessoires") {
    if (t.includes("chafing")) return "Chafing dish";
    return "Accessoires";
  }
  return null;
}

function forcedBucket(sectionId: string, title: string) {
  const t = title.toLowerCase();
  if (sectionId === "nappage") {
    if (t.includes("serviette")) {
      return { id: "nappage::serviettes", title: "Serviettes de table", subcategory: "Serviettes de table", useLabel: null as string | null };
    }
    if (t.includes("rectang")) {
      return { id: "nappage::rect", title: "Nappes rectangulaires", subcategory: "Nappes rectangulaires", useLabel: null };
    }
    return { id: "nappage::rondes", title: "Nappes rondes", subcategory: "Nappes rondes", useLabel: null };
  }
  if (t.includes("chemin de fleurs") || t.includes("chemin de pampas")) {
    let id = "chemin::fleurs";
    let name = "Chemin de fleurs";
    if (t.includes("rosalie")) {
      id = "chemin::rosalie";
      name = "Chemin de fleurs Rosalie";
    } else if (t.includes("jade")) {
      id = "chemin::jade";
      name = "Chemin de fleurs Jade";
    } else if (t.includes("pampas")) {
      id = "chemin::pampas";
      name = "Chemin de pampas";
    }
    let useLabel = "Table";
    if (t.includes("candy")) useLabel = "Candy bar";
    else if (t.includes("portail")) useLabel = "Portails";
    else if (/1\s*m\b/.test(t)) useLabel = "1 m";
    return { id: `${sectionId}::${id}`, title: name, subcategory: "Chemins de fleurs", useLabel };
  }
  return null;
}

function stemOf(title: string) {
  let t = decodeTitle(title).toLowerCase();
  t = t.replace(/^location\s+(de\s+|d['’]\s*)?/i, "");
  t = t.replace(/pour\s+candy\s+bar/g, " ");
  t = t.replace(/pour\s+vos\s+portails/g, " ");
  for (const color of COLORS) t = t.replace(color.test, " ");
  t = t.replace(/ø\s*[\d\s./]+\s*cm/g, " ");
  t = t.replace(/\d+\s*[x×]\s*\d+\s*cm/g, " ");
  t = t.replace(/\d+\s*\/\s*\d+\s*cm/g, " ");
  t = t.replace(/\b\d+(?:[.,]\d+)?\s*(?:cm|cl)\b/g, " ");
  t = t.replace(/\b\d+\s*[x×]\s*\d+\s*m\b/g, " ");
  t = t.replace(/\b\d+\s*m\s*\d+\b|\b\d+m\d+\b|\b\d+\s*m\b/g, " ");
  t = t.replace(/\b(petite|grande|nue|non garnie)\b/g, " ");
  t = t.replace(/[()]/g, " ");
  t = t.replace(/\s+/g, " ").trim();
  return t;
}

function prettifyStem(stem: string) {
  if (!stem) return "Article";
  return stem.charAt(0).toUpperCase() + stem.slice(1);
}

const NAPPE_ORDER = ["nappage::rondes", "nappage::rect", "nappage::serviettes"];
const PANNEAUX_SUB_ORDER = ["Panneaux", "Chiffres géants", "Lettres géantes"];

export function groupProducts(products: RentalProduct[], sectionId: string): CatalogGroup[] {
  const map = new Map<string, CatalogGroup>();

  for (const product of products) {
    const title = decodeTitle(product.title);
    const family = (product.variant_group || "").trim();
    const chosenColor = explicitColor(product.variant_color, product.variant_color_hex);
    const forced = family ? null : forcedBucket(sectionId, title);
    const color = chosenColor ?? extractColor(title);
    const sizeLabel = (product.variant_size || "").trim() || extractSize(title);
    const stem = stemOf(title);
    const key = family ? familyGroupKey(sectionId, family) : forced?.id ?? `${sectionId}::${stem || product.id}`;
    const existing = map.get(key);
    const variant: CatalogVariant = {
      product,
      colorName: color?.name ?? null,
      colorHex: color?.hex ?? null,
      sizeLabel,
      useLabel: (product.variant_option || "").trim() || forced?.useLabel || null,
    };

    if (existing) {
      existing.variants.push(variant);
      if (!existing.capacity) existing.capacity = extractCapacity(product.description);
      if (!existing.splitSizes) existing.splitSizes = splitRoundTableSizes(title);
    } else {
      map.set(key, {
        id: key,
        sectionId,
        title: family || forced?.title || prettifyStem(stem || stripLocationPrefix(title)),
        subcategory: forced?.subcategory ?? subcategoryFor(sectionId, title),
        variants: [variant],
        splitSizes: splitRoundTableSizes(title),
        capacity: extractCapacity(product.description),
        note: null,
      });
    }
  }

  const groups = Array.from(map.values());
  for (const group of groups) {
    const uses = Array.from(new Set(group.variants.map((v) => v.useLabel).filter(Boolean))) as string[];
    if (uses.length > 1) {
      group.note = `Plusieurs options : ${uses.join(", ")}. Le tarif suit l’option choisie.`;
    }
    group.variants.sort((a, b) => (a.colorName || "").localeCompare(b.colorName || "", "fr"));
  }

  groups.sort((a, b) => {
    if (a.sectionId === "panneaux" && b.sectionId === "panneaux") {
      const ap = PANNEAUX_SUB_ORDER.indexOf(a.subcategory || "");
      const bp = PANNEAUX_SUB_ORDER.indexOf(b.subcategory || "");
      if (ap !== bp) return (ap === -1 ? 99 : ap) - (bp === -1 ? 99 : bp);
    }
    const ai = NAPPE_ORDER.indexOf(a.id);
    const bi = NAPPE_ORDER.indexOf(b.id);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    const as = Math.min(...a.variants.map((v) => v.product.sort_order ?? 0));
    const bs = Math.min(...b.variants.map((v) => v.product.sort_order ?? 0));
    return as - bs;
  });

  return groups;
}

export function sharedSizeLabel(group: CatalogGroup): string | null {
  const labels = Array.from(new Set(group.variants.map((v) => v.sizeLabel).filter(Boolean))) as string[];
  if (labels.length === 1 && !group.splitSizes) return labels[0];
  return null;
}
