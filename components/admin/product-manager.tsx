"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import type { RentalProduct } from "@/types/product";
import { removeSiteFile, uploadSiteFile } from "@/utils/site-storage";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { EditorDialog } from "@/components/admin/editor-dialog";
import { fallbackCatalogProducts, resolveSectionId } from "@/data/catalog-products";
import {
  COLOR_PRESETS,
  inferredVariant,
  stripLocationPrefix,
  suggestVariantFamily,
} from "@/utils/catalog-groups";

const categories = [
  "Tables",
  "Chaises",
  "Vaisselle & couverts",
  "Nappes & serviettes de table",
  "Centres de table & fleurs",
  "Arches & décors",
  "Banquettes & mobilier lounge",
  "Éclairage & néons LED",
  "Candy Bar & présentoirs",
  "Rideaux & potelets VIP",
  "Autres accessoires",
  "Art de la table",
  "Nappage & Textile",
  "Serviettes de table",
  "Centres de table",
  "Compositions florales",
  "Arches & Décors",
  "Banquettes & Lounge",
  "Éclairage & Néons",
  "Candy Bar & Présentoirs",
  "Rideaux & Lycra",
  "Potelets VIP",
];

const unitSuggestions = ["pièce", "table", "nappe", "set", "paire", "kit", "mètre"];

type Draft = {
  title: string;
  description: string;
  category: string;
  price: string;
  unit: string;
  is_published: boolean;
  is_featured: boolean;
  file: File | null;
  preview: string;
  images: string[];
  newGalleryFiles: File[];
  newImageUrl: string;
  variant_group: string;
  variant_color: string;
  variant_color_hex: string;
  variant_size: string;
  variant_option: string;
};

const VARIANT_FIELDS = ["variant_group", "variant_color", "variant_color_hex", "variant_size", "variant_option"] as const;

function columnMissing(message: string) {
  const cache = message.match(/could not find the '([a-z0-9_]+)' column/i);
  if (cache) return cache[1];
  const relation = message.match(/column "([a-z0-9_]+)" of relation/i);
  if (relation) return relation[1];
  return null;
}

function optionalText(value: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

async function writeProduct(
  supabase: ReturnType<typeof createClient>,
  mode: "create" | "edit",
  id: string | undefined,
  payload: Record<string, unknown>,
  sortOrder?: number
) {
  const current: Record<string, unknown> = { ...payload };
  const dropped: string[] = [];
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const body = mode === "create" ? { ...current, sort_order: sortOrder } : current;
    const query =
      mode === "create"
        ? supabase.from("rental_products").insert(body).select().single()
        : supabase.from("rental_products").update(body).eq("id", id as string).select().single();
    const res = await query;
    if (!res.error) return { data: res.data as RentalProduct, dropped };
    const column = columnMissing(res.error.message || "");
    if (!column || !(column in current)) return { error: res.error, dropped };
    delete current[column];
    dropped.push(column);
  }
  return { error: new Error("Enregistrement impossible."), dropped };
}

function variantSaveWarning(dropped: string[]) {
  if (!dropped.some((column) => (VARIANT_FIELDS as readonly string[]).includes(column))) return "";
  return " La fiche est enregistrée, mais les variantes ne le sont pas encore. Exécutez le script supabase/add_product_variants.sql dans Supabase, puis enregistrez à nouveau.";
}

const emptyDraft = (): Draft => ({
  title: "",
  description: "",
  category: categories[0],
  price: "",
  unit: "pièce",
  is_published: true,
  is_featured: false,
  file: null,
  preview: "",
  images: [],
  newGalleryFiles: [],
  newImageUrl: "",
  variant_group: "",
  variant_color: "",
  variant_color_hex: "",
  variant_size: "",
  variant_option: "",
});

const draftFrom = (item: RentalProduct): Draft => {
  const images =
    item.images && item.images.length > 0
      ? [...item.images]
      : item.public_url
      ? [item.public_url]
      : [];
  return {
    title: item.title,
    description: item.description,
    category: item.category,
    price: item.price !== null && item.price !== undefined ? String(item.price) : "",
    unit: item.unit || "pièce",
    is_published: item.is_published,
    is_featured: item.is_featured,
    file: null,
    preview: item.public_url,
    images,
    newGalleryFiles: [],
    newImageUrl: "",
    variant_group: item.variant_group || "",
    variant_color: item.variant_color || "",
    variant_color_hex: item.variant_color_hex || "",
    variant_size: item.variant_size || "",
    variant_option: item.variant_option || "",
  };
};

export function ProductManager({
  initialProducts,
  onProductsChange,
  tableError = false,
}: {
  initialProducts: RentalProduct[];
  onProductsChange?: (products: RentalProduct[]) => void;
  tableError?: boolean;
}) {
  const [products, setProductsState] = useState(initialProducts);
  const productsRef = useRef(products);
  const setProducts = (update: RentalProduct[] | ((current: RentalProduct[]) => RentalProduct[])) => {
    const next = typeof update === "function" ? update(productsRef.current) : update;
    productsRef.current = next;
    setProductsState(next);
    onProductsChange?.(next);
  };
  const [query, setQuery] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "published" | "draft">("all");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [editor, setEditor] = useState<{ mode: "create" | "edit"; item?: RentalProduct; draft: Draft } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<RentalProduct | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [pendingFamily, setPendingFamily] = useState<{ family: string; ids: string[] } | null>(null);
  const [attaching, setAttaching] = useState(false);

  useEffect(() => {
    setProductsState(initialProducts);
    productsRef.current = initialProducts;
  }, [initialProducts]);

  useEffect(() => {
    const supabase = createClient();
    const load = async () => {
      const { data, error } = await supabase
        .from("rental_products")
        .select("*")
        .order("sort_order", { ascending: true });
      if (!error && data) {
        const enriched = (data as RentalProduct[]).map((dbP) => {
          const match = fallbackCatalogProducts.find(
            (fp) => fp.title.toLowerCase().trim() === dbP.title.toLowerCase().trim()
          );
          return {
            ...dbP,
            images:
              dbP.images && dbP.images.length > 0
                ? dbP.images
                : match?.images && match.images.length > 0
                ? match.images
                : [dbP.public_url],
          };
        });
        setProducts(enriched);
      }
    };

    const channel = supabase
      .channel("nguenda-admin-products-pricing")
      .on("postgres_changes", { event: "*", schema: "public", table: "rental_products" }, () => {
        void load();
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const familyKey = (item: RentalProduct) => (item.variant_group || "").trim().toLowerCase();
    const familyRank = new Map<string, number>();
    for (const item of products) {
      const key = familyKey(item);
      if (!key) continue;
      const rank = item.sort_order ?? 0;
      const prev = familyRank.get(key);
      if (prev === undefined || rank < prev) familyRank.set(key, rank);
    }
    return products
      .filter((item) => {
        if (visibilityFilter === "published" && !item.is_published) return false;
        if (visibilityFilter === "draft" && item.is_published) return false;
        if (!needle) return true;
        return (
          item.title.toLowerCase().includes(needle) ||
          stripLocationPrefix(item.title).toLowerCase().includes(needle) ||
          item.category.toLowerCase().includes(needle) ||
          item.description.toLowerCase().includes(needle) ||
          (item.variant_group || "").toLowerCase().includes(needle) ||
          (item.variant_color || "").toLowerCase().includes(needle)
        );
      })
      .sort((a, b) => {
        const rankA = familyRank.get(familyKey(a)) ?? a.sort_order ?? 0;
        const rankB = familyRank.get(familyKey(b)) ?? b.sort_order ?? 0;
        if (rankA !== rankB) return rankA - rankB;
        const byColor = (a.variant_color || "").localeCompare(b.variant_color || "", "fr");
        if (byColor !== 0) return byColor;
        return (a.sort_order ?? 0) - (b.sort_order ?? 0);
      });
  }, [products, query, visibilityFilter]);

  const draftCount = useMemo(() => products.filter((p) => !p.is_published).length, [products]);
  const publishedCount = useMemo(() => products.filter((p) => p.is_published).length, [products]);

  const closeEditor = () => {
    if (editor?.draft.file && editor.draft.preview.startsWith("blob:")) URL.revokeObjectURL(editor.draft.preview);
    setEditor(null);
  };

  const chooseFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file || !editor) return;
    if (editor.draft.preview.startsWith("blob:")) URL.revokeObjectURL(editor.draft.preview);
    const newPreview = URL.createObjectURL(file);
    setEditor({
      ...editor,
      draft: {
        ...editor.draft,
        file,
        preview: newPreview,
        images: editor.draft.images.length ? editor.draft.images : [newPreview],
      },
    });
  };

  const chooseMultipleGalleryFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length || !editor) return;
    setEditor({
      ...editor,
      draft: {
        ...editor.draft,
        newGalleryFiles: [...editor.draft.newGalleryFiles, ...files],
      },
    });
  };

  const removeGalleryImage = (indexToRemove: number) => {
    if (!editor) return;
    const removedUrl = editor.draft.images[indexToRemove];
    const nextImages = editor.draft.images.filter((_, idx) => idx !== indexToRemove);
    let nextPreview = editor.draft.preview;
    if (nextPreview === removedUrl) {
      nextPreview = nextImages[0] || "";
    }
    setEditor({
      ...editor,
      draft: {
        ...editor.draft,
        images: nextImages,
        preview: nextPreview,
      },
    });
  };

  const setAsMainImage = (url: string) => {
    if (!editor) return;
    setEditor({
      ...editor,
      draft: {
        ...editor.draft,
        preview: url,
        file: null,
      },
    });
  };

  const addImageUrlToGallery = () => {
    if (!editor || !editor.draft.newImageUrl.trim()) return;
    const url = editor.draft.newImageUrl.trim();
    if (!editor.draft.images.includes(url)) {
      setEditor({
        ...editor,
        draft: {
          ...editor.draft,
          images: [...editor.draft.images, url],
          newImageUrl: "",
        },
      });
    }
  };

  const togglePublish = async (item: RentalProduct) => {
    const nextPublished = !item.is_published;
    setStatus(nextPublished ? `Mise en ligne de ${item.title}…` : `Masquage de ${item.title}…`);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("rental_products")
      .update({ is_published: nextPublished })
      .eq("id", item.id)
      .select()
      .single();

    if (error) {
      setStatus(`Erreur : ${error.message}`);
      return;
    }
    if (data) {
      setProducts((current) => current.map((p) => (p.id === item.id ? { ...p, ...(data as RentalProduct) } : p)));
      setStatus(nextPublished ? "Produit publié sur le catalogue." : "Produit passé en brouillon.");
    }
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor) return;
    if (editor.mode === "create" && !editor.draft.file && !editor.draft.preview) {
      setStatus("Ajoutez une photo du produit.");
      return;
    }

    setSaving(true);
    setStatus(editor.mode === "create" ? "Ajout en cours…" : "Mise à jour…");
    const supabase = createClient();
    const { draft, item, mode } = editor;

    try {
      let publicUrl = editor.draft.preview || item?.public_url || "";
      let storagePath = item?.storage_path || "";
      let previousPath: string | null = null;

      // Téléversement photo principale si changée
      if (draft.file) {
        const uploaded = await uploadSiteFile(supabase, draft.file, "products");
        publicUrl = uploaded.publicUrl;
        storagePath = uploaded.storagePath;
        previousPath = item?.storage_path || null;
      }

      // Téléversement des nouvelles photos de galerie
      const uploadedGalleryUrls: string[] = [];
      for (const f of draft.newGalleryFiles) {
        try {
          const up = await uploadSiteFile(supabase, f, "products");
          uploadedGalleryUrls.push(up.publicUrl);
        } catch (uploadErr) {
          console.warn("Échec upload photo galerie:", uploadErr);
        }
      }

      // Concaténer et dédupliquer les photos de la galerie
      let finalImages = [...draft.images, ...uploadedGalleryUrls];
      if (publicUrl && !finalImages.includes(publicUrl)) {
        finalImages.unshift(publicUrl);
      }
      finalImages = Array.from(new Set(finalImages.filter(Boolean)));

      const numPrice = draft.price ? parseFloat(draft.price.replace(",", ".")) : null;

      const colorName = optionalText(draft.variant_color);
      const colorHex = /^#[0-9a-fA-F]{6}$/.test(draft.variant_color_hex.trim())
        ? draft.variant_color_hex.trim()
        : null;

      const payload = {
        title: draft.title.trim() || "Nouveau produit",
        description: draft.description.trim(),
        category: draft.category,
        price: Number.isNaN(numPrice) ? null : numPrice,
        unit: draft.unit.trim() || "pièce",
        is_published: draft.is_published,
        is_featured: draft.is_featured,
        storage_path: storagePath,
        public_url: publicUrl,
        images: finalImages,
        variant_group: optionalText(draft.variant_group),
        variant_color: colorName,
        variant_color_hex: colorName ? colorHex : null,
        variant_size: optionalText(draft.variant_size),
        variant_option: optionalText(draft.variant_option),
      };

      if (mode === "edit" && !item) throw new Error("Article introuvable.");

      const written = await writeProduct(
        supabase,
        mode,
        item?.id,
        payload,
        mode === "create" ? products.length + 1 : undefined
      );

      if (written.error) {
        if (mode === "create" && draft.file) await removeSiteFile(supabase, storagePath);
        if (mode === "edit" && draft.file) await removeSiteFile(supabase, storagePath);
        throw written.error;
      }

      if (previousPath && previousPath !== storagePath) {
        await removeSiteFile(supabase, previousPath);
      }

      if (written.data) {
        const variantsKept = !variantSaveWarning(written.dropped);
        const saved: RentalProduct = {
          ...written.data,
          images: finalImages,
          ...(variantsKept
            ? {
                variant_group: payload.variant_group,
                variant_color: payload.variant_color,
                variant_color_hex: payload.variant_color_hex,
                variant_size: payload.variant_size,
                variant_option: payload.variant_option,
              }
            : {}),
        };
        setProducts((current) =>
          mode === "create" ? [...current, saved] : current.map((entry) => (entry.id === item?.id ? saved : entry))
        );
      }

      const warning = variantSaveWarning(written.dropped);
      setStatus(
        (mode === "create"
          ? "Produit et sa galerie photos ajoutés avec succès !"
          : "Fiche produit et galerie photos mises à jour avec succès !") + warning
      );

      closeEditor();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "L’enregistrement a échoué. Réessayez.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    const supabase = createClient();
    const { error } = await supabase.from("rental_products").delete().eq("id", pendingDelete.id);
    if (error) {
      setStatus(error.message);
      setDeleting(false);
      return;
    }
    if (pendingDelete.storage_path && !pendingDelete.storage_path.startsWith("seed/")) {
      await removeSiteFile(supabase, pendingDelete.storage_path);
    }
    setProducts((current) => current.filter(({ id }) => id !== pendingDelete.id));
    setStatus("Produit retiré du catalogue.");
    setPendingDelete(null);
    setDeleting(false);
  };

  const editorFamily = editor
    ? editor.draft.variant_group.trim() || (editor.draft.title.trim() ? suggestVariantFamily(editor.draft.title) : "")
    : "";
  const detected = editor?.draft.title.trim() ? inferredVariant({ title: editor.draft.title }) : null;
  const familySiblings = editorFamily
    ? products.filter((product) => {
        if (editor?.item && product.id === editor.item.id) return false;
        return (product.variant_group || "").trim().toLowerCase() === editorFamily.toLowerCase();
      })
    : [];
  const similarProducts = editor && editorFamily
    ? products.filter((product) => {
        if (resolveSectionId(product) !== resolveSectionId({ title: editor.draft.title, category: editor.draft.category })) {
          return false;
        }
        const assigned = (product.variant_group || "").trim().toLowerCase();
        if (assigned && assigned !== editorFamily.toLowerCase()) return false;
        return suggestVariantFamily(product.title).toLowerCase() === editorFamily.toLowerCase();
      })
    : [];
  const knownFamilies = Array.from(
    new Set(products.map((product) => (product.variant_group || "").trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, "fr"));

  const patchDraft = (partial: Partial<Draft>) => {
    setEditor((current) => (current ? { ...current, draft: { ...current.draft, ...partial } } : current));
  };

  const applyDetected = () => {
    if (!editor || !detected) return;
    patchDraft({
      variant_group: editor.draft.variant_group.trim() || detected.family,
      variant_color: editor.draft.variant_color.trim() || detected.colorName || "",
      variant_color_hex: editor.draft.variant_color_hex.trim() || detected.colorHex || "",
      variant_size: editor.draft.variant_size.trim() || detected.sizeLabel || "",
    });
  };

  const startNewColor = () => {
    if (!editor || editor.mode !== "edit" || !editor.item) return;
    const family = editor.draft.variant_group.trim() || suggestVariantFamily(editor.draft.title);
    const saved = products.find((product) => product.id === editor.item?.id);
    const savedFamily = (saved?.variant_group || editor.item.variant_group || "").trim();
    if (!savedFamily) {
      patchDraft({ variant_group: editor.draft.variant_group.trim() || family });
      setStatus(
        `Enregistrez d’abord la famille « ${family} » sur cette fiche, ou regroupez les articles proches. Le nouveau coloris rejoindra ensuite la même fiche du catalogue.`
      );
      return;
    }
    setEditor({
      mode: "create",
      draft: {
        ...emptyDraft(),
        title: editor.draft.title,
        description: editor.draft.description,
        category: editor.draft.category,
        price: editor.draft.price,
        unit: editor.draft.unit,
        is_published: editor.draft.is_published,
        variant_group: savedFamily,
        variant_size: editor.draft.variant_size || saved?.variant_size || "",
        variant_option: editor.draft.variant_option || saved?.variant_option || "",
        variant_color_hex: "#c6a15b",
      },
    });
    setStatus("Nouvelle couleur : indiquez le coloris, ajoutez sa photo, puis enregistrez.");
  };

  const confirmApplyFamily = async () => {
    if (!pendingFamily) return;
    setAttaching(true);
    const supabase = createClient();
    const family = pendingFamily.family;
    const next = [...productsRef.current];
    let droppedVariants = false;

    try {
      for (const id of pendingFamily.ids) {
        const product = next.find((item) => item.id === id);
        if (!product) continue;
        const inferred = inferredVariant(product);
        const payload = {
          variant_group: family,
          variant_color: product.variant_color?.trim() || inferred.colorName,
          variant_color_hex: product.variant_color_hex?.trim() || inferred.colorHex,
          variant_size: product.variant_size?.trim() || inferred.sizeLabel,
        };
        const written = await writeProduct(supabase, "edit", id, payload);
        if (written.error) {
          if (written.dropped.some((column) => column.startsWith("variant_"))) {
            droppedVariants = true;
            break;
          }
          throw written.error;
        }
        if (variantSaveWarning(written.dropped)) droppedVariants = true;
        const index = next.findIndex((item) => item.id === id);
        if (written.data && index !== -1) {
          next[index] = {
            ...next[index],
            ...written.data,
            ...payload,
          };
        }
      }

      setProducts(next);
      setEditor((current) => {
        if (!current) return current;
        const inferred = inferredVariant({ title: current.draft.title });
        const variant_color = current.draft.variant_color.trim() || inferred.colorName || "";
        const variant_color_hex = current.draft.variant_color_hex.trim() || inferred.colorHex || "";
        const variant_size = current.draft.variant_size.trim() || inferred.sizeLabel || "";
        return {
          ...current,
          item: current.item
            ? {
                ...current.item,
                variant_group: family,
                variant_color,
                variant_color_hex,
                variant_size,
              }
            : current.item,
          draft: {
            ...current.draft,
            variant_group: family,
            variant_color,
            variant_color_hex,
            variant_size,
          },
        };
      });
      setStatus(
        droppedVariants
          ? variantSaveWarning(["variant_group"])
          : `Famille « ${family} » appliquée à ${pendingFamily.ids.length} article${pendingFamily.ids.length > 1 ? "s" : ""}.`
      );
      setPendingFamily(null);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Le regroupement a échoué.");
    } finally {
      setAttaching(false);
    }
  };

  return (
    <>
      {tableError && (
        <div className="admin-table-error-banner">
          <div className="admin-table-error-head">
            <span className="admin-table-error-icon">⚠️</span>
            <h3>Table Supabase « rental_products » non initialisée</h3>
          </div>
          <p>
            Exécutez le script <code>supabase/upgrade_rental_cart_and_catalog.sql</code> dans votre console Supabase pour activer la persistance complète des 137 produits et de leurs 331 photos en détail.
          </p>
        </div>
      )}

      <div className="admin-toolbar">
        <div>
          <h2>Catalogue Location, Tarifs & Galeries Photos</h2>
          <p>
            Gérez les pièces, leurs tarifs, leurs photos et leurs variantes (couleur, taille, finition). Les coloris d’une même famille s’affichent sur une seule fiche du catalogue.
          </p>
        </div>
        <button
          className="button button-gold"
          onClick={() => setEditor({ mode: "create", draft: emptyDraft() })}
          type="button"
        >
          Ajouter une pièce <span>+</span>
        </button>
      </div>

      <div className="admin-filters-bar">
        <div className="admin-status-tabs">
          <button
            type="button"
            className={visibilityFilter === "all" ? "status-tab is-active" : "status-tab"}
            onClick={() => setVisibilityFilter("all")}
          >
            Tous ({products.length})
          </button>
          <button
            type="button"
            className={visibilityFilter === "published" ? "status-tab is-active" : "status-tab"}
            onClick={() => setVisibilityFilter("published")}
          >
            ● En ligne ({publishedCount})
          </button>
          <button
            type="button"
            className={visibilityFilter === "draft" ? "status-tab is-active" : "status-tab"}
            onClick={() => setVisibilityFilter("draft")}
          >
            ○ Brouillons à compléter ({draftCount})
          </button>
        </div>

        <div className="admin-search-wrap">
          <input
            aria-label="Rechercher un produit"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher un produit, une catégorie…"
            type="search"
            value={query}
          />
        </div>
      </div>

      {status && <p aria-live="polite" className="admin-status">{status}</p>}

      {visible.length === 0 ? (
        <div className="empty-library">
          {tableError
            ? "La table de location doit être initialisée dans Supabase pour afficher les produits."
            : "Aucun produit ne correspond à votre filtre."}
        </div>
      ) : (
        <div className="admin-media-grid">
          {visible.map((item) => {
            const photoCount = item.images?.length || 1;
            return (
              <article className="admin-media-card" key={item.id}>
                <div className="admin-thumb">
                  <img
                    alt={item.title}
                    src={item.public_url}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/chaise_napoleon.jpg";
                    }}
                  />
                  {item.is_featured && <span>À LA UNE</span>}
                  <span className="admin-thumb-photo-badge" title="Nombre de photos affichées au client">
                    📷 {photoCount} photo{photoCount > 1 ? "s" : ""}
                  </span>
                  <div className="admin-thumb-price">
                    {item.price !== null && item.price !== undefined ? (
                      <strong>{item.price.toFixed(2)} € <small>/ {item.unit || "pièce"}</small></strong>
                    ) : (
                      <span>Tarif libre</span>
                    )}
                  </div>
                </div>

                <div className="admin-card-details">
                  <div className="admin-card-top-row">
                    <button
                      type="button"
                      className={`visibility-badge-btn ${item.is_published ? "is-live" : "is-draft"}`}
                      onClick={() => togglePublish(item)}
                      title="Cliquer pour changer la visibilité"
                    >
                      {item.is_published ? "● En ligne" : "○ Brouillon (Masqué)"}
                    </button>
                    <span className="admin-cat-pill">{item.category}</span>
                  </div>

                  <h3>{stripLocationPrefix(item.title)}</h3>
                  {(item.variant_group || item.variant_color || item.variant_size || item.variant_option) && (
                    <p className="admin-variant-line">
                      {item.variant_color_hex && (
                        <i className="admin-variant-dot" style={{ background: item.variant_color_hex }} />
                      )}
                      {[item.variant_group, item.variant_color, item.variant_size, item.variant_option].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="admin-card-copy">{item.description}</p>

                  {/* Aperçu des autres photos du produit */}
                  {item.images && item.images.length > 1 && (
                    <div className="admin-card-gallery-preview" title="Photos en détail visibles lors du clic client">
                      {item.images.slice(0, 5).map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt=""
                          className="admin-mini-thumb"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ))}
                      {item.images.length > 5 && (
                        <span className="admin-more-photos-tag">+{item.images.length - 5}</span>
                      )}
                    </div>
                  )}

                  <div className="card-actions">
                    <button
                      className="small-button"
                      onClick={() => setEditor({ mode: "edit", item, draft: draftFrom(item) })}
                      type="button"
                    >
                      Modifier
                    </button>
                    <button className="small-button danger" onClick={() => setPendingDelete(item)} type="button">
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* MODAL D'ÉDITION & GESTION MULTI-PHOTOS DU PRODUIT */}
      <EditorDialog
        eyebrow={editor?.mode === "edit" ? "Modifier la pièce" : "Nouvelle pièce de location"}
        onClose={() => {
          if (pendingFamily) return;
          closeEditor();
        }}
        open={Boolean(editor)}
        title={editor?.mode === "edit" ? "Mettre à jour ce produit et ses photos" : "Ajouter une pièce au catalogue"}
      >
        {editor && (
          <form className="editor-form" onSubmit={save}>
            <div className="form-fields">
              <label>
                Nom du produit *
                <input
                  onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, title: event.target.value } })}
                  placeholder="Ex. Chaise Napoléon blanche"
                  required
                  value={editor.draft.title}
                />
              </label>
              <label>
                Catégorie
                <select
                  onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, category: event.target.value } })}
                  value={editor.draft.category}
                >
                  {categories.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-fields">
              <label>
                Prix unitaire (€)
                <input
                  type="number"
                  step="0.10"
                  min="0"
                  placeholder="Ex. 4.00"
                  value={editor.draft.price}
                  onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, price: event.target.value } })}
                />
              </label>
              <label>
                Unité de facturation
                <input
                  list="unit-suggestions"
                  placeholder="Ex. pièce, table, mètre..."
                  value={editor.draft.unit}
                  onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, unit: event.target.value } })}
                />
                <datalist id="unit-suggestions">
                  {unitSuggestions.map((u) => (
                    <option key={u} value={u} />
                  ))}
                </datalist>
              </label>
            </div>

            <label>
              Description détaillée
              <textarea
                onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, description: event.target.value } })}
                placeholder="Dimensions, coloris, matière, conseils d'utilisation..."
                rows={3}
                value={editor.draft.description}
              />
            </label>

            <div className="admin-variant-box">
              <div>
                <strong>Variantes</strong>
                <p className="admin-gallery-editor-hint">
                  Donnez le même nom de famille à chaque coloris. Sur le catalogue, ils forment une seule fiche avec des pastilles.
                </p>
              </div>

              <label>
                Famille d’articles
                <input
                  list="variant-families"
                  onChange={(event) => patchDraft({ variant_group: event.target.value })}
                  placeholder="Ex. Chaise Napoléon, Nappe ronde"
                  value={editor.draft.variant_group}
                />
                <datalist id="variant-families">
                  {knownFamilies.map((family) => (
                    <option key={family} value={family} />
                  ))}
                </datalist>
              </label>

              <div className="form-fields">
                <label>
                  Couleur
                  <input
                    list="variant-color-names"
                    onChange={(event) => {
                      const name = event.target.value;
                      const preset = COLOR_PRESETS.find((color) => color.name.toLowerCase() === name.trim().toLowerCase());
                      patchDraft({
                        variant_color: name,
                        variant_color_hex: preset ? preset.hex : editor.draft.variant_color_hex,
                      });
                    }}
                    placeholder="Ex. Vert sauge, Terracotta"
                    value={editor.draft.variant_color}
                  />
                  <datalist id="variant-color-names">
                    {COLOR_PRESETS.map((color) => (
                      <option key={color.name} value={color.name} />
                    ))}
                  </datalist>
                </label>
                <label>
                  Pastille
                  <span className="admin-color-field">
                    <input
                      aria-label="Couleur de la pastille"
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(editor.draft.variant_color_hex) ? editor.draft.variant_color_hex : "#c6a15b"}
                      onChange={(event) => patchDraft({ variant_color_hex: event.target.value })}
                    />
                    <input
                      aria-label="Code couleur"
                      onChange={(event) => patchDraft({ variant_color_hex: event.target.value })}
                      placeholder="#c6a15b"
                      value={editor.draft.variant_color_hex}
                    />
                  </span>
                </label>
              </div>

              <div className="admin-color-presets" aria-label="Couleurs proposées">
                {COLOR_PRESETS.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={
                      editor.draft.variant_color.toLowerCase() === color.name.toLowerCase()
                        ? "admin-color-swatch is-selected"
                        : "admin-color-swatch"
                    }
                    style={{ background: color.hex }}
                    title={color.name}
                    aria-label={color.name}
                    onClick={() => patchDraft({ variant_color: color.name, variant_color_hex: color.hex })}
                  />
                ))}
              </div>

              <div className="form-fields">
                <label>
                  Taille ou format
                  <input
                    onChange={(event) => patchDraft({ variant_size: event.target.value })}
                    placeholder="Ex. Ø 290 cm, 50/50 cm"
                    value={editor.draft.variant_size}
                  />
                </label>
                <label>
                  Autre option
                  <input
                    onChange={(event) => patchDraft({ variant_option: event.target.value })}
                    placeholder="Ex. Candy bar, matière, finition"
                    value={editor.draft.variant_option}
                  />
                </label>
              </div>

              {detected && (detected.colorName || detected.sizeLabel) && (
                <p className="admin-gallery-editor-hint">
                  Détecté dans le titre
                  {detected.colorName ? ` : ${detected.colorName}` : ""}
                  {detected.sizeLabel ? `${detected.colorName ? "," : " :"} ${detected.sizeLabel}` : ""}.
                  Famille proposée : {detected.family}.
                </p>
              )}

              <div className="admin-variant-actions">
                <button type="button" className="small-button" onClick={applyDetected} disabled={!detected}>
                  Reprendre la détection
                </button>
                <button type="button" className="small-button" onClick={startNewColor} disabled={editor.mode !== "edit"}>
                  Ajouter une couleur
                </button>
                {similarProducts.length > 1 && (
                  <button
                    type="button"
                    className="small-button"
                    onClick={() =>
                      setPendingFamily({
                        family: editorFamily,
                        ids: similarProducts.map((product) => product.id),
                      })
                    }
                  >
                    Regrouper {similarProducts.length} articles « {editorFamily} »
                  </button>
                )}
              </div>

              {familySiblings.length > 0 && (
                <div className="admin-sibling-list">
                  <span>Autres coloris de cette famille</span>
                  <div>
                    {familySiblings.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        className="admin-sibling-chip"
                        title="Ouvre cette fiche. Les modifications non enregistrées de la fiche actuelle seront perdues."
                        onClick={() => setEditor({ mode: "edit", item: product, draft: draftFrom(product) })}
                      >
                        {product.variant_color_hex && (
                          <i style={{ background: product.variant_color_hex }} />
                        )}
                        {product.variant_color || stripLocationPrefix(product.title)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* SECTION GALERIE PHOTOS DÉTAILLÉES (MULTI-PHOTOS COMME SUR MDÉCOR) */}
            <div className="admin-gallery-editor-box">
              <div className="admin-gallery-editor-header">
                <div>
                  <strong>Galerie de photos en détail ({editor.draft.images.length + editor.draft.newGalleryFiles.length} photo(s))</strong>
                  <p className="admin-gallery-editor-hint">
                    Photos cliquables affichées dans la visionneuse grand format comme sur MDÉCOR. Vous pouvez ajouter des photos supplémentaires ou remplacer la photo principale.
                  </p>
                </div>
              </div>

              {/* Grille des photos actuelles */}
              <div className="admin-gallery-thumbnails-grid">
                {editor.draft.images.map((imgUrl, idx) => {
                  const isMain = editor.draft.preview === imgUrl;
                  return (
                    <div key={`${imgUrl}-${idx}`} className={`admin-gallery-thumb-card ${isMain ? "is-main" : ""}`}>
                      <img
                        src={imgUrl}
                        alt={`Photo ${idx + 1}`}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/chaise_napoleon.jpg";
                        }}
                      />
                      {isMain ? (
                        <span className="admin-gallery-main-pill">★ Principale</span>
                      ) : (
                        <button
                          type="button"
                          className="admin-gallery-star-btn"
                          onClick={() => setAsMainImage(imgUrl)}
                          title="Définir comme photo principale"
                        >
                          Définir principale
                        </button>
                      )}
                      <button
                        type="button"
                        className="admin-gallery-del-btn"
                        onClick={() => removeGalleryImage(idx)}
                        title="Retirer cette photo"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}

                {/* Photos locales en attente d'upload */}
                {editor.draft.newGalleryFiles.map((file, idx) => (
                  <div key={file.name + idx} className="admin-gallery-thumb-card is-pending">
                    <div className="admin-pending-tag">
                      <span>📁 {file.name}</span>
                      <small>(sera ajoutée à l’enregistrement)</small>
                    </div>
                    <button
                      type="button"
                      className="admin-gallery-del-btn"
                      onClick={() => {
                        if (!editor) return;
                        setEditor({
                          ...editor,
                          draft: {
                            ...editor.draft,
                            newGalleryFiles: editor.draft.newGalleryFiles.filter((_, i) => i !== idx),
                          },
                        });
                      }}
                      title="Annuler"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Contrôles d'ajout de photos */}
              <div className="admin-gallery-add-bar">
                <label className="admin-gallery-file-btn">
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    onChange={chooseMultipleGalleryFiles}
                  />
                  <span>+ Téléverser des photos supplémentaires</span>
                </label>

                <div className="admin-gallery-url-field">
                  <input
                    type="url"
                    placeholder="Ou coller une URL d’image (https://…)"
                    value={editor.draft.newImageUrl}
                    onChange={(e) =>
                      setEditor({
                        ...editor,
                        draft: { ...editor.draft, newImageUrl: e.target.value },
                      })
                    }
                  />
                  <button
                    type="button"
                    className="small-button"
                    onClick={addImageUrlToGallery}
                    disabled={!editor.draft.newImageUrl.trim()}
                  >
                    Ajouter l’URL
                  </button>
                </div>
              </div>
            </div>

            <div className="editor-toggles">
              <label className="publish-toggle">
                <input
                  checked={editor.draft.is_published}
                  onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, is_published: event.target.checked } })}
                  type="checkbox"
                />
                Publier sur le catalogue en ligne
              </label>
              <label className="publish-toggle">
                <input
                  checked={editor.draft.is_featured}
                  onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, is_featured: event.target.checked } })}
                  type="checkbox"
                />
                Afficher en avant-première sur l’accueil
              </label>
            </div>

            <div className="admin-modal-actions">
              <button className="small-button" onClick={closeEditor} type="button">
                Annuler
              </button>
              <button className="button button-gold" disabled={saving} type="submit">
                {saving ? "Enregistrement…" : editor.mode === "edit" ? "Mettre à jour le produit" : "Ajouter le produit"}
              </button>
            </div>
          </form>
        )}
      </EditorDialog>

      <ConfirmDialog
        confirmLabel="Supprimer"
        message="Cette action retire définitivement la pièce et sa fiche du catalogue."
        busy={deleting}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        open={Boolean(pendingDelete)}
        title={`Supprimer « ${pendingDelete?.title || ""} » ?`}
      />

      <ConfirmDialog
        confirmLabel="Regrouper"
        message={`Les ${pendingFamily?.ids.length || 0} articles dont le titre correspond à « ${pendingFamily?.family || ""} » recevront cette famille. Leurs couleurs déjà saisies restent inchangées. Les couleurs encore vides sont reprises du titre.`}
        busy={attaching}
        onCancel={() => {
          if (!attaching) setPendingFamily(null);
        }}
        onConfirm={confirmApplyFamily}
        open={Boolean(pendingFamily)}
        title={`Regrouper sous « ${pendingFamily?.family || ""} » ?`}
      />
    </>
  );
}
