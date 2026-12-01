"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, CloseIcon } from "@/components/icons";
import { createClient, isSupabaseConfigured } from "@/utils/supabase/client";
import type { MediaItem } from "@/types/media";

const fallbackMedia: MediaItem[] = [
  { id: "local-1", title: "Baptême — panneau rose et fleurs orange", category: "Baptême", media_type: "image", storage_path: "", public_url: "/images/photo_galerie.jpg", alt_text: "Panneau de bienvenue fuchsia et bouquet orange du baptême d'Inaya", sort_order: 1, is_published: true },
  { id: "local-2", title: "Baptême rose et orange", category: "Baptême", media_type: "image", storage_path: "", public_url: "/images/photo_galerie1.jpg", alt_text: "Arche rose et ballons orange du baptême d'Inaya", sort_order: 2, is_published: true },
  { id: "local-3", title: "Baptême d'Inaya, rose et orange", category: "Baptême", media_type: "image", storage_path: "", public_url: "/images/photo_galerie3.jpg", alt_text: "Ensemble du baptême : panneau, arche rose et ballons orange", sort_order: 3, is_published: true },
  { id: "local-4", title: "Baby shower bleu", category: "Baby shower", media_type: "image", storage_path: "", public_url: "/images/photo_galerie4.jpg", alt_text: "Baby shower bleu de Mathilde et Demir", sort_order: 4, is_published: true },
  { id: "local-5", title: "Anniversaire 1 an", category: "Anniversaire", media_type: "image", storage_path: "", public_url: "/images/photo_galerie5.jpg", alt_text: "Décor d'anniversaire Joram Alexandre is One", sort_order: 5, is_published: true },
  { id: "local-6", title: "Baby shower fleuri", category: "Baby shower", media_type: "image", storage_path: "", public_url: "/images/photo_galerie6.jpg", alt_text: "Fond Baby Mazreku et compositions florales", sort_order: 6, is_published: true },
  { id: "local-7", title: "Arche fuchsia & mur floral", category: "Anniversaire", media_type: "image", storage_path: "", public_url: "/images/realisation_arche_fuchsia.jpg", alt_text: "Arche rose, ballons et cascade de fleurs fuchsia pour un anniversaire", sort_order: 7, is_published: true },
  { id: "local-8", title: "Baby shower bohème", category: "Baby shower", media_type: "image", storage_path: "", public_url: "/images/realisation_baby_shower_boheme.jpg", alt_text: "Arches nude, ballons terracotta et herbes de pampa pour une baby shower", sort_order: 8, is_published: true },
  { id: "local-9", title: "Bloom Bar en plein air", category: "Bloom Bar", media_type: "image", storage_path: "", public_url: "/images/realisation_bloom_bar.jpg", alt_text: "Bloom Bar Nguenda Event avec fleurs fraîches en plein air", sort_order: 9, is_published: true },
  { id: "local-10", title: "Premier anniversaire sauge & caramel", category: "Anniversaire", media_type: "image", storage_path: "", public_url: "/images/realisation_anniversaire_1an_sauge.jpg", alt_text: "Décor 1 an vert sauge avec chiffre géant en ballons et ourson", sort_order: 10, is_published: true },
  { id: "local-11", title: "Centre de table fleuri", category: "Réception", media_type: "image", storage_path: "", public_url: "/images/realisation_centre_table_floral.jpg", alt_text: "Vase martini garni de fleurs colorées sur table dressée", sort_order: 11, is_published: true },
  { id: "local-12", title: "Arche papillons pastel", category: "Anniversaire", media_type: "image", storage_path: "", public_url: "/images/realisation_arche_papillons.jpg", alt_text: "Arche rose et lilas ornée de papillons et ballons pastel", sort_order: 12, is_published: true },
  { id: "local-13", title: "Baby shower fleurie", category: "Baby shower", media_type: "image", storage_path: "", public_url: "/images/realisation_baby_shower_floral.jpg", alt_text: "Arches blanches, compositions florales bleues et présentoirs dorés", sort_order: 13, is_published: true },
  { id: "local-14", title: "Premier anniversaire pop", category: "Anniversaire", media_type: "image", storage_path: "", public_url: "/images/realisation_anniversaire_1an_rose.jpg", alt_text: "Décor 1 an rose et jaune avec chiffre géant en ballons", sort_order: 14, is_published: true },
  { id: "local-15", title: "EVJF tout en rose", category: "EVJF", media_type: "image", storage_path: "", public_url: "/images/realisation_evjf_rose.jpg", alt_text: "Table dressée et arche de ballons roses pour un EVJF", sort_order: 15, is_published: true },
  { id: "local-16", title: "Arche fuchsia, vue d'ensemble", category: "Anniversaire", media_type: "image", storage_path: "", public_url: "/images/realisation_arche_fuchsia2.jpg", alt_text: "Arche rose et guéridon avec compositions florales fuchsia", sort_order: 16, is_published: true },
];

const captionFixes: Record<string, Pick<MediaItem, "title" | "category" | "alt_text">> = {
  "/images/photo_galerie.jpg": {
    title: "Baptême — panneau rose et fleurs orange",
    category: "Baptême",
    alt_text: "Panneau de bienvenue fuchsia et bouquet orange du baptême d'Inaya",
  },
  "/images/photo_galerie1.jpg": {
    title: "Baptême rose et orange",
    category: "Baptême",
    alt_text: "Arche rose et ballons orange du baptême d'Inaya",
  },
  "/images/photo_galerie3.jpg": {
    title: "Baptême d'Inaya, rose et orange",
    category: "Baptême",
    alt_text: "Ensemble du baptême : panneau, arche rose et ballons orange",
  },
  "/images/photo_galerie4.jpg": {
    title: "Baby shower bleu",
    category: "Baby shower",
    alt_text: "Baby shower bleu de Mathilde et Demir, drapé et arche de ballons",
  },
  "/images/photo_galerie5.jpg": {
    title: "Anniversaire 1 an",
    category: "Anniversaire",
    alt_text: "Décor d'anniversaire Joram Alexandre is One",
  },
  "/images/photo_galerie6.jpg": {
    title: "Baby shower fleuri",
    category: "Baby shower",
    alt_text: "Fond Baby Mazreku et compositions florales",
  },
  "/images/realisation_bloom_bar.jpg": {
    title: "Bloom Bar en plein air",
    category: "Bloom Bar",
    alt_text: "Bar à fleurs Nguenda Event installé en extérieur",
  },
  "/images/bloom_bar.jpg": {
    title: "Bloom Bar Nguenda Event",
    category: "Bloom Bar",
    alt_text: "Présentation du Bloom Bar, bar à fleurs Nguenda Event",
  },
};

const normalize = (value: unknown): MediaItem => {
  const item = value as MediaItem;
  const fix = captionFixes[(item.public_url || "").trim()];
  const originalTitle = (item.title || "").trim();
  const rawTitle = (fix?.title || originalTitle).trim();
  let cleanTitle =
    !rawTitle || /^\d+$/.test(rawTitle) || /^(img|dsc|vid|photo)[_-]?\d+/i.test(rawTitle)
      ? `Réalisation ${fix?.category || item.category || "Nguenda Event"}`
      : rawTitle;
  const bloomContext = `${item.category || ""} ${fix?.category || ""} ${item.public_url || ""} ${item.alt_text || ""} ${fix?.alt_text || ""}`;
  if (/coin\s*photo/i.test(`${originalTitle} ${cleanTitle}`) && /bloom/i.test(`${bloomContext} ${originalTitle} ${cleanTitle}`)) {
    cleanTitle = "Bar à fleurs";
  }
  return {
    ...item,
    title: cleanTitle,
    category: fix?.category || item.category,
    alt_text: fix?.alt_text || item.alt_text,
  };
};

export function LiveGallery({
  limit,
  showFilters = true,
  gridClassName,
}: {
  limit?: number;
  showFilters?: boolean;
  gridClassName?: string;
} = {}) {
  const [media, setMedia] = useState<MediaItem[]>(fallbackMedia);
  const [category, setCategory] = useState("Tout");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const supabase = createClient();
    const load = async () => {
      const { data } = await supabase
        .from("media")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (data?.length) setMedia(data.map(normalize));
    };

    void load();

    const channel = supabase
      .channel("nguenda-public-media")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "media" }, (payload) => {
        const item = normalize(payload.new);
        if (item.is_published) setMedia((current) => [item, ...current.filter(({ id }) => id !== item.id)]);
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "media" }, (payload) => {
        const item = normalize(payload.new);
        setMedia((current) => {
          const withoutItem = current.filter(({ id }) => id !== item.id);
          return item.is_published ? [item, ...withoutItem] : withoutItem;
        });
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "media" }, (payload) => {
        setMedia((current) => current.filter(({ id }) => id !== payload.old.id));
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const categories = ["Tout", ...Array.from(new Set(media.map(({ category: itemCategory }) => itemCategory)))];
  const filtered = category === "Tout" ? media : media.filter((item) => item.category === category);
  const visibleMedia = (() => {
    if (!limit) return filtered;
    const seenUrls = new Set<string>();
    const uniquePhotos: MediaItem[] = [];
    for (const item of filtered) {
      if (item.media_type === "video") continue;
      const urlKey = (item.public_url || "").trim();
      if (!urlKey || seenUrls.has(urlKey)) continue;
      seenUrls.add(urlKey);
      uniquePhotos.push(item);
      if (uniquePhotos.length >= limit) break;
    }
    return uniquePhotos;
  })();

  const activeItem = activeIndex !== null ? visibleMedia[activeIndex] : null;

  const showNext = () => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % visibleMedia.length));
  };

  const showPrev = () => {
    setActiveIndex((current) => (current === null ? null : (current - 1 + visibleMedia.length) % visibleMedia.length));
  };

  const closeLightbox = () => setActiveIndex(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeIndex, visibleMedia.length]);

  return (
    <div>
      {showFilters && categories.length > 2 && (
        <div className="gallery-filters" aria-label="Filtrer les réalisations">
          {categories.map((itemCategory) => (
            <button
              className={category === itemCategory ? "active" : ""}
              key={itemCategory}
              onClick={() => {
                setCategory(itemCategory);
                setActiveIndex(null);
              }}
              type="button"
            >
              {itemCategory}
            </button>
          ))}
        </div>
      )}

      <div className={gridClassName || "gallery-grid"}>
        {visibleMedia.map((item, index) => (
          <article
            aria-label={`Agrandir la photo : ${item.title}`}
            className={`gallery-card is-interactive ${item.public_url.includes("bloom") ? "is-bloom" : ""} ${gridClassName ? "home-gallery-card" : `gallery-card-${(index % 6) + 1}`}`}
            key={item.id}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(index);
              }
            }}
            role="button"
            tabIndex={0}
          >
            {item.media_type === "video" ? (
              <video autoPlay className="gallery-media" loop muted playsInline src={item.public_url} />
            ) : (
              <img
                alt={item.alt_text || item.title}
                className="gallery-media"
                decoding="async"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/photo_galerie.jpg";
                }}
                src={item.public_url}
              />
            )}
            <div className="gallery-copy">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}
      </div>

      {activeItem && (
        <div
          aria-labelledby="lightbox-title"
          aria-modal="true"
          className="lightbox-overlay"
          onClick={closeLightbox}
          role="dialog"
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <div className="lightbox-meta">
                <span className="lightbox-category">{activeItem.category}</span>
                <h3 className="lightbox-title" id="lightbox-title">{activeItem.title}</h3>
              </div>
              <div className="lightbox-controls">
                <span className="lightbox-counter">
                  {(activeIndex ?? 0) + 1} / {visibleMedia.length}
                </span>
                <button
                  aria-label="Fermer la vue agrandie"
                  className="lightbox-close"
                  onClick={closeLightbox}
                  type="button"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <button
                aria-label="Image précédente"
                className="lightbox-nav prev"
                onClick={showPrev}
                type="button"
              >
                <ChevronLeft />
              </button>

              <div className="lightbox-media-wrapper">
                {activeItem.media_type === "video" ? (
                  <video
                    autoPlay
                    className="lightbox-media"
                    controls
                    playsInline
                    src={activeItem.public_url}
                  />
                ) : (
                  <img
                    alt={activeItem.alt_text || activeItem.title}
                    className="lightbox-media"
                    src={activeItem.public_url}
                  />
                )}
              </div>

              <button
                aria-label="Image suivante"
                className="lightbox-nav next"
                onClick={showNext}
                type="button"
              >
                <ChevronRight />
              </button>
            </div>

            <div className="lightbox-footer">
              <Link
                className="button button-gold lightbox-cta"
                href={`/devis?prestation=${encodeURIComponent(activeItem.title)}`}
                onClick={closeLightbox}
              >
                Demander cette scénographie pour mon événement <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
