"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/utils/supabase/client";
import type { RentalProduct } from "@/types/product";
import {
  CATEGORY_SECTIONS,
  LEGACY_CATEGORY_REDIRECTS,
  canonicalProductTitle,
  fallbackCatalogProducts,
  resolveSectionId,
} from "@/data/catalog-products";

import {
  ArrowUpRight,
  SearchIcon,
  EyeIcon,
} from "@/components/icons";
import { ProductDetailModal } from "@/components/product-detail-modal";
import { CatalogGroupCard } from "@/components/catalog-group-card";
import { CATALOG_PAGE_SIZE, groupProducts, stripLocationPrefix } from "@/utils/catalog-groups";

export function LiveCatalogue({
  featuredOnly = false,
  limit,
  cta = "devis",
  initialCategory,
  singleCategoryPage = false,
}: {
  featuredOnly?: boolean;
  limit?: number;
  cta?: "devis" | "catalogue";
  initialCategory?: string;
  singleCategoryPage?: boolean;
}) {
  const [products, setProducts] = useState<RentalProduct[]>(fallbackCatalogProducts);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory || "all");
  const [searchQuery, setSearchQuery] = useState("");
  const [subFilters, setSubFilters] = useState<Record<string, string>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [selectedProduct, setSelectedProduct] = useState<RentalProduct | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  // Synchronisation Supabase en direct
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const supabase = createClient();

    const load = async () => {
      const { data, error } = await supabase
        .from("rental_products")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (!error && data?.length) {
        const titled = (data as RentalProduct[]).map((dbP) => ({
          ...dbP,
          title: canonicalProductTitle(dbP.title),
        }));
        if (titled.length >= 50) {
          // La base Supabase est pleinement initialisée : enrichir avec les galeries locales si DB n'a pas encore le champ images
          const enriched = titled.map((dbP) => {
            const match = fallbackCatalogProducts.find(
              (fp) => fp.title.toLowerCase().trim() === dbP.title.toLowerCase().trim()
            );
            return {
              ...dbP,
              category: match?.category || dbP.category,
              images:
                dbP.images && dbP.images.length > 0
                  ? dbP.images
                  : match?.images && match.images.length > 0
                  ? match.images
                  : [dbP.public_url],
            };
          });
          const known = new Set(enriched.map((item) => item.title.toLowerCase().trim()));
          const extras = fallbackCatalogProducts.filter((item) => {
            const title = item.title.toLowerCase().trim();
            if (known.has(title)) return false;
            return (
              title.includes("nappe rectangulaire") ||
              title.includes("panneau de") ||
              title.includes("lettres géantes") ||
              title.includes("lettres geantes") ||
              title.includes("chiffres géants")
            );
          });
          setProducts([...enriched, ...extras]);
        } else {
          // Fusion pour garantir l'affichage complet même si Supabase n'a pas encore exécuté la migration complète
          const dbMap = new Map<string, RentalProduct>();
          titled.forEach((p) => {
            dbMap.set(p.title.toLowerCase().trim(), p);
          });

          // Conserver les produits locaux enrichis des modifications DB et conserver les galeries photos
          const merged = fallbackCatalogProducts.map((localP) => {
            const match = dbMap.get(localP.title.toLowerCase().trim());
            if (match) {
              return {
                ...localP,
                price: match.price !== null && match.price !== undefined ? match.price : localP.price,
                unit: match.unit || localP.unit,
                public_url:
                  match.public_url && !match.public_url.includes("cat_")
                    ? match.public_url
                    : localP.public_url,
                images:
                  match.images && match.images.length > 0
                    ? match.images
                    : localP.images,
                category: match.category || localP.category,
                is_published: match.is_published,
                is_featured: match.is_featured,
                variant_group: match.variant_group || localP.variant_group,
                variant_color: match.variant_color || localP.variant_color,
                variant_color_hex: match.variant_color_hex || localP.variant_color_hex,
                variant_size: match.variant_size || localP.variant_size,
                variant_option: match.variant_option || localP.variant_option,
              };
            }
            return localP;
          });

          // Ajouter les éventuels produits créés en admin qui n'étaient pas dans le fallback
          titled.forEach((dbP) => {
            const titleLower = canonicalProductTitle(dbP.title).toLowerCase().trim();
            if (!merged.some((m) => m.title.toLowerCase().trim() === titleLower)) {
              merged.push({
                ...dbP,
                images: dbP.images && dbP.images.length > 0 ? dbP.images : [dbP.public_url],
              } as RentalProduct);
            }
          });

          setProducts(merged);
        }
      }
    };

    void load();

    const channel = supabase
      .channel("nguenda-public-catalogue-mdecor")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "rental_products" },
        () => {
          void load();
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const published = useMemo(
    () => products.filter((item) => item.is_published),
    [products]
  );
  const featured = useMemo(
    () => published.filter((item) => item.is_featured),
    [published]
  );

  // Synchronisation avec l'URL : ouverture directe si ?produit=id ou ?categorie=id
  useEffect(() => {
    if (typeof window === "undefined" || published.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("categorie");
    if (catParam && !initialCategory) {
      const raw = catParam.toLowerCase().trim();
      const catLower = LEGACY_CATEGORY_REDIRECTS[raw] || raw;
      const matchedSec = CATEGORY_SECTIONS.find(
        (s) =>
          s.id === catLower ||
          s.category.toLowerCase() === catLower ||
          s.matchCategories.some((c) => c.toLowerCase() === catLower)
      );
      if (matchedSec) {
        setActiveCategory(matchedSec.id);
      }
    }
    const prodParam = params.get("produit");
    if (prodParam) {
      const paramLower = prodParam.toLowerCase().trim();
      const match = published.find(
        (p) =>
          p.id.toLowerCase() === paramLower ||
          p.title.toLowerCase().includes(paramLower)
      );
      if (match) {
        setSelectedProduct(match);
        setIsModalOpen(true);
      }
    }
  }, [published, initialCategory]);

  // Ouverture de la vue détaillée / galerie photos (comme sur MDÉCOR)
  const handleOpenProduct = (item: RentalProduct) => {
    setSelectedProduct(item);
    setIsModalOpen(true);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("produit", item.id);
      window.history.replaceState(null, "", url.toString());
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("produit");
      window.history.replaceState(null, "", url.toString());
    }
  };

  // Navigation produit suivant / précédent dans la liste
  const handleNextProduct = () => {
    if (!selectedProduct || navList.length === 0) return;
    const currentIdx = navList.findIndex((p) => p.id === selectedProduct.id);
    const nextIdx = currentIdx < navList.length - 1 ? currentIdx + 1 : 0;
    const nextProd = navList[nextIdx];
    setSelectedProduct(nextProd);
    if (typeof window !== "undefined" && nextProd) {
      const url = new URL(window.location.href);
      url.searchParams.set("produit", nextProd.id);
      window.history.replaceState(null, "", url.toString());
    }
  };

  const handlePrevProduct = () => {
    if (!selectedProduct || navList.length === 0) return;
    const currentIdx = navList.findIndex((p) => p.id === selectedProduct.id);
    const prevIdx = currentIdx > 0 ? currentIdx - 1 : navList.length - 1;
    const prevProd = navList[prevIdx];
    setSelectedProduct(prevProd);
    if (typeof window !== "undefined" && prevProd) {
      const url = new URL(window.location.href);
      url.searchParams.set("produit", prevProd.id);
      window.history.replaceState(null, "", url.toString());
    }
  };

  // Sélection de catégorie : filtre instantané ou vue complète
  const selectCategory = (sectionId: string) => {
    setActiveCategory(sectionId);
    if (navBarRef.current) {
      navBarRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Filtrage par recherche
  const query = searchQuery.trim().toLowerCase();

  // Regroupement par rubriques simplifiées (les articles non classés vont dans « Autres accessoires »)
  const sectionsData = useMemo(() => {
    return CATEGORY_SECTIONS.map((sec) => {
      const items = published.filter((p) => {
        if (resolveSectionId(p) !== sec.id) return false;
        if (!query) return true;
        return (
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          sec.category.toLowerCase().includes(query)
        );
      });

      return {
        ...sec,
        items,
        count: items.length,
      };
    }).filter((sec) => sec.items.length > 0);
  }, [published, query]);

  // Sections visibles : soit tout le catalogue structuré (mode "all"), soit la catégorie sélectionnée
  const visibleSections = useMemo(() => {
    if (activeCategory === "all") return sectionsData;
    return sectionsData.filter((sec) => sec.id === activeCategory);
  }, [sectionsData, activeCategory]);

  // Liste utilisée pour la navigation précédent / suivant dans la fiche produit
  const navList = useMemo(
    () => visibleSections.flatMap((sec) => sec.items),
    [visibleSections]
  );

  // Si on est sur la page d'accueil (featuredOnly), présenter une sélection variée
  if (featuredOnly) {
    const targetSections = ["chaises", "tables", "vaisselle", "nappage", "centres-table", "arches"];
    const diversePicks: RentalProduct[] = [];
    for (const secId of targetSections) {
      const catMatches = published.filter((p) => resolveSectionId(p) === secId);
      const picked = catMatches.find((p) => p.is_featured) || catMatches[0];
      if (picked && !diversePicks.some((d) => d.id === picked.id)) {
        diversePicks.push(picked);
      }
    }
    const fallbackPool = featured.length ? featured : published;
    for (const p of fallbackPool) {
      if (!diversePicks.some((d) => d.id === p.id)) {
        diversePicks.push(p);
      }
    }
    const visibleFeatured = diversePicks.slice(0, limit || 6);

    return (
      <>
        <div className="rental-grid">
          {visibleFeatured.map((item) => {
            const price = item.price || 0;
            const photoCount = item.images?.length || 1;
            const categoryHref = `/catalogue/${resolveSectionId(item)}`;

            return (
              <article className="rental-card is-visible mdecor-card" data-reveal key={item.id}>
                <div
                  className="rental-card-media-wrap rental-card-clickable-media"
                  onClick={() => handleOpenProduct(item)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Voir les photos et détails de ${item.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenProduct(item);
                    }
                  }}
                >
                  <img
                    alt={item.title}
                    decoding="async"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/chaise_napoleon.jpg";
                    }}
                    src={item.public_url}
                  />
                  <span className="rental-card-cat-badge">{item.category}</span>
                  {photoCount > 1 && (
                    <span className="rental-card-photos-count">
                      <EyeIcon width={13} height={13} /> {photoCount} photos
                    </span>
                  )}
                  <div className="rental-card-hover-overlay">
                    <span className="rental-card-hover-badge">
                      <EyeIcon width={14} height={14} /> Aperçu & photos
                    </span>
                  </div>
                </div>
                <div className="rental-card-content">
                  <div className="rental-card-header">
                    <h3
                      className="rental-card-title-clickable"
                      onClick={() => handleOpenProduct(item)}
                    >
                      {stripLocationPrefix(item.title)}
                    </h3>
                    <div className="rental-card-pricing">
                      {price > 0 ? (
                        <div className="rental-price-tag">
                          <span className="price-amount">{price.toFixed(2)} €</span>
                          <span className="price-unit"> / {item.unit || "pièce"}</span>
                        </div>
                      ) : (
                        <span className="rental-price-ondemand">Tarif sur devis</span>
                      )}
                    </div>
                  </div>
                  <p>{item.description}</p>
                  <button
                    type="button"
                    className="rental-card-quick-view-link"
                    onClick={() => handleOpenProduct(item)}
                  >
                    <EyeIcon width={13} height={13} />
                    <span>Voir photos ({photoCount}) & détails</span>
                  </button>
                  <div className="rental-card-footer">
                    <a className="button button-outline-ink" href={categoryHref}>
                      Voir tous les modèles ({item.category}) <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Modal détaillée avec galerie photo pour la page d'accueil */}
        <ProductDetailModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onPrev={handlePrevProduct}
          onNext={handleNextProduct}
        />
      </>
    );
  }

  // Rendu complet du Catalogue organisé par sections comme MDÉCOR
  return (
    <div className="mdecor-catalog-layout">
      {/* 1. BARRE DE NAVIGATION THÉMATIQUE FIXE / FLOTTANTE */}
      <nav
        className="mdecor-nav-bar"
        ref={navBarRef}
        aria-label="Navigation des catégories de location"
      >
        <div className="mdecor-nav-inner">
          <div className="mdecor-nav-links">
            {singleCategoryPage ? (
              <a
                href="/catalogue"
                className={`mdecor-nav-item ${activeCategory === "all" ? "is-active" : ""}`}
              >
                <span>Tout le catalogue</span>
              </a>
            ) : (
              <button
                type="button"
                className={`mdecor-nav-item ${activeCategory === "all" ? "is-active" : ""}`}
                onClick={() => selectCategory("all")}
              >
                <span>Tout le catalogue</span>
              </button>
            )}

            {sectionsData.map((sec) => {
              if (sec.count === 0) return null;
              const isActive = activeCategory === sec.id;

              if (singleCategoryPage) {
                return (
                  <a
                    key={sec.id}
                    href={`/catalogue/${sec.id}`}
                    className={`mdecor-nav-item ${isActive ? "is-active" : ""}`}
                  >
                    <span>{sec.title}</span>
                  </a>
                );
              }

              return (
                <button
                  type="button"
                  key={sec.id}
                  className={`mdecor-nav-item ${isActive ? "is-active" : ""}`}
                  onClick={() => selectCategory(sec.id)}
                >
                  <span>{sec.title}</span>
                </button>
              );
            })}
          </div>

          {/* Recherche en direct */}
          <div className="mdecor-search-wrapper">
            <SearchIcon className="mdecor-search-icon" />
            <input
              type="search"
              placeholder="Rechercher une table, chaise, nappe..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Rechercher dans toute la location"
            />
            {searchQuery && (
              <button
                type="button"
                className="mdecor-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Effacer la recherche"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* 2. CONTENU DU CATALOGUE : SECTIONS BIEN SÉPARÉES COMME SUR MDÉCOR */}
      <div className="mdecor-sections-container">
        {activeCategory !== "all" && !singleCategoryPage && (
          <div className="mdecor-filter-notice">
            <span>
              Catégorie : <strong>{visibleSections[0]?.title}</strong> ({visibleSections[0]?.count || 0} modèles disponibles à la location)
            </span>
            <button
              type="button"
              className="mdecor-reset-filter-btn"
              onClick={() => selectCategory("all")}
            >
              ← Voir tout le catalogue ({published.length} pièces)
            </button>
          </div>
        )}

        {visibleSections.length === 0 ? (
          <div className="mdecor-empty-search">
            <h3>Aucun produit trouvé {searchQuery ? `pour « ${searchQuery} »` : "dans cette catégorie"}</h3>
            <p>Vérifiez l’orthographe ou réinitialisez pour voir tous nos équipements.</p>
            <button
              type="button"
              className="button button-gold"
              onClick={() => {
                setSearchQuery("");
                selectCategory("all");
              }}
            >
              Afficher toute la location
            </button>
          </div>
        ) : (
          visibleSections.map((sec) => (
            <section
              key={sec.id}
              id={`section-${sec.id}`}
              className="mdecor-category-section"
            >
              {!singleCategoryPage && (
                <header className="mdecor-section-header mdecor-section-header-compact">
                  <h2 className="mdecor-section-title">{sec.title}</h2>
                  <p className="mdecor-section-subtitle">{sec.subtitle}</p>
                </header>
              )}

              {(() => {
                const groups = groupProducts(sec.items, sec.id);
                const subs = Array.from(
                  new Set(groups.map((group) => group.subcategory).filter(Boolean) as string[])
                );
                const activeSub = subFilters[sec.id] || "all";
                const filteredGroups =
                  activeSub === "all" ? groups : groups.filter((group) => group.subcategory === activeSub);
                const showAll = Boolean(expandedSections[sec.id]);
                const visibleGroups = showAll ? filteredGroups : filteredGroups.slice(0, CATALOG_PAGE_SIZE);

                return (
                  <>
                    {subs.length > 1 && (
                      <div className="catalog-subfilters" role="tablist" aria-label={`Filtres ${sec.title}`}>
                        <button
                          type="button"
                          className={activeSub === "all" ? "is-active" : ""}
                          onClick={() => setSubFilters((current) => ({ ...current, [sec.id]: "all" }))}
                        >
                          Tout
                        </button>
                        {subs.map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            className={activeSub === sub ? "is-active" : ""}
                            onClick={() => {
                              setSubFilters((current) => ({ ...current, [sec.id]: sub }));
                              setExpandedSections((current) => ({ ...current, [sec.id]: false }));
                            }}
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="rental-grid mdecor-grid">
                      {visibleGroups.map((group) => (
                        <CatalogGroupCard key={group.id} group={group} onOpen={handleOpenProduct} />
                      ))}
                    </div>
                    {filteredGroups.length > CATALOG_PAGE_SIZE && !showAll && (
                      <div className="catalog-see-more">
                        <button
                          type="button"
                          className="button button-outline-ink"
                          onClick={() => setExpandedSections((current) => ({ ...current, [sec.id]: true }))}
                        >
                          Voir plus d’articles
                        </button>
                      </div>
                    )}
                  </>
                );
              })()}

              {/* Ligne de séparation élégante entre catégories */}
              <div className="mdecor-section-divider" />
            </section>
          ))
        )}
      </div>

      {/* Modal détaillée avec galerie photo complète (comme sur MDÉCOR) */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPrev={handlePrevProduct}
        onNext={handleNextProduct}
      />
    </div>
  );
}
