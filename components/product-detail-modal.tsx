"use client";

import { useEffect, useState, useMemo } from "react";
import type { RentalProduct } from "@/types/product";
import { useCart } from "@/components/cart-context";
import {
  clampQty,
  formatTariff,
  inclusionNote,
  splitRoundTableSizes,
  titleWithVariant,
} from "@/utils/catalog-groups";
import {
  CloseIcon,
  ChevronLeft,
  ChevronRight,
  CartIcon,
  CheckIcon,
  SparklesIcon,
  TruckIcon,
  CompassIcon,
  ArrowRight,
  ZoomInIcon,
} from "@/components/icons";

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: {
  product: RentalProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const { addItem, openCart, itemCount } = useCart();
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Reset states when product changes
  useEffect(() => {
    if (product) {
      setActivePhotoIdx(0);
      setQty(1);
      setIsAdded(false);
      setIsZoomed(false);
    }
  }, [product?.id]);

  // Handle escape and keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft") {
        if (allImages.length > 1) {
          setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : allImages.length - 1));
        }
      } else if (e.key === "ArrowRight") {
        if (allImages.length > 1) {
          setActivePhotoIdx((prev) => (prev < allImages.length - 1 ? prev + 1 : 0));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = origOverflow;
    };
  }, [isOpen, onClose, isZoomed]);

  const allImages = useMemo(() => {
    if (!product) return [];
    const list: string[] = [];
    if (product.images && product.images.length > 0) {
      product.images.forEach((img) => {
        if (img && !list.includes(img)) list.push(img);
      });
    }
    if (product.public_url && !list.includes(product.public_url)) {
      list.unshift(product.public_url);
    }
    return list.length > 0 ? list : ["/images/chaise_napoleon.jpg"];
  }, [product]);

  if (!isOpen || !product) return null;

  const currentImage = allImages[activePhotoIdx] || product.public_url || "/images/chaise_napoleon.jpg";
  const price = product.price || 0;
  const tariff = formatTariff(product.price, product.unit);
  const displayTitle = titleWithVariant(product);
  const sizes = splitRoundTableSizes(product.title);
  const capacity = (product.description || "").match(/(\d+\s*à\s*\d+)\s*convives/i);
  const inclusion = inclusionNote(product);
  const totalPrice = price * qty;

  const handleAddToCart = () => {
    addItem({ ...product, title: displayTitle }, qty);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2200);
  };

  const nextPhoto = () => {
    setActivePhotoIdx((prev) => (prev < allImages.length - 1 ? prev + 1 : 0));
  };

  const prevPhoto = () => {
    setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : allImages.length - 1));
  };

  return (
    <div
      className="product-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div className="product-modal-dialog">
        {/* Navigation d'en-tête */}
        <header className="product-modal-topbar">
          <div className="product-modal-breadcrumbs">
            <span className="modal-cat-tag">{product.category}</span>
            <span className="modal-breadcrumb-sep">/</span>
            <span className="modal-item-name">{product.title}</span>
          </div>

          <div className="product-modal-top-actions">
            {onPrev && (
              <button
                type="button"
                className="modal-nav-arrow"
                onClick={onPrev}
                title="Produit précédent"
                aria-label="Produit précédent"
              >
                <ChevronLeft />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                className="modal-nav-arrow"
                onClick={onNext}
                title="Produit suivant"
                aria-label="Produit suivant"
              >
                <ChevronRight />
              </button>
            )}
            <button
              type="button"
              className="product-modal-close"
              onClick={onClose}
              title="Fermer la vue détaillée (Échap)"
              aria-label="Fermer"
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        {/* Corps principal : 2 colonnes (Galerie & Détails) */}
        <div className="product-modal-body">
          {/* COLONNE GAUCHE : GALERIE DE PHOTOS DÉTAILLÉES */}
          <div className="product-modal-gallery">
            <div className="product-main-media-wrap">
              <img
                key={currentImage}
                alt={`${product.title} - Vue ${activePhotoIdx + 1}`}
                src={currentImage}
                className={`product-main-img ${isZoomed ? "is-zoomed" : ""}`}
                decoding="async"
                loading="eager"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/chaise_napoleon.jpg";
                }}
                onClick={() => setIsZoomed((z) => !z)}
              />

              {/* Bouton Zoom */}
              <button
                type="button"
                className="gallery-zoom-trigger"
                onClick={() => setIsZoomed((z) => !z)}
                title={isZoomed ? "Dézoomer" : "Agrandir la photo"}
              >
                <ZoomInIcon />
                <span>{isZoomed ? "Réduire" : "Zoom"}</span>
              </button>

              {/* Badges sur l'image */}
              <div className="gallery-badges">
                <span className="gallery-badge-stock">Sur réservation</span>
                {allImages.length > 1 && (
                  <span className="gallery-badge-counter">
                    {activePhotoIdx + 1} / {allImages.length} photos
                  </span>
                )}
              </div>

              {/* Flèches de navigation photo */}
              {allImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow-prev"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevPhoto();
                    }}
                    aria-label="Photo précédente"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="gallery-arrow gallery-arrow-next"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextPhoto();
                    }}
                    aria-label="Photo suivante"
                  >
                    <ChevronRight />
                  </button>
                </>
              )}
            </div>

            {/* MINIATURES CLIQUABLES (comme sur mdecor) */}
            {allImages.length > 1 ? (
              <div className="product-thumbnails-strip" aria-label="Photos en détail">
                {allImages.map((imgUrl, idx) => {
                  const isActive = idx === activePhotoIdx;
                  return (
                    <button
                      type="button"
                      key={`${imgUrl}-${idx}`}
                      className={`product-thumb-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => setActivePhotoIdx(idx)}
                      aria-label={`Afficher la photo ${idx + 1}`}
                    >
                      <img
                        alt={`Miniature ${idx + 1}`}
                        src={imgUrl}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/chaise_napoleon.jpg";
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="product-single-photo-hint">
                <span>✦</span> Photo officielle de la collection Nguenda Event
              </p>
            )}
          </div>

          {/* COLONNE DROITE : INFORMATIONS PRODUIT & AJOUT PANIER */}
          <div className="product-modal-info">
            <div className="modal-product-header">
              <span className="modal-pre-title">LOCATION DE MATÉRIEL HAUT DE GAMME</span>
              <h2 id="modal-product-title">{displayTitle}</h2>

              <div className="modal-price-box">
                {price > 0 ? (
                  <div className="modal-price-row">
                    <span className="modal-price-val">{tariff.amount}</span>
                    {tariff.suffix && <span className="modal-price-unit">{tariff.suffix}</span>}
                  </div>
                ) : (
                  <div className="modal-price-row">
                    <span className="modal-price-ondemand">Tarif sur devis personnalisé</span>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-divider" />

            {/* Description */}
            <div className="modal-desc-section">
              <h3 className="modal-subheading">Description du produit</h3>
              <p className="modal-desc-text">
                {product.description ||
                  "Pièce maîtresse sélectionnée pour sa qualité irréprochable et son élégance lors de mariages, réceptions privées et événements professionnels d'exception."}
              </p>
            </div>

            {/* Caractéristiques détaillées */}
            <div className="modal-specs-grid">
              <div className="modal-spec-card">
                <span className="modal-spec-label">Catégorie</span>
                <strong className="modal-spec-value">{product.category}</strong>
              </div>
              {sizes && (
                <div className="modal-spec-card">
                  <span className="modal-spec-label">Diamètres</span>
                  <strong className="modal-spec-value">{sizes.join(" ou ")}</strong>
                </div>
              )}
              {capacity && (
                <div className="modal-spec-card">
                  <span className="modal-spec-label">Capacité</span>
                  <strong className="modal-spec-value">{capacity[1]} convives</strong>
                </div>
              )}
              {inclusion && (
                <div className="modal-spec-card">
                  <span className="modal-spec-label">Inclus</span>
                  <strong className="modal-spec-value">{inclusion}</strong>
                </div>
              )}
            </div>

            {/* Sélecteur de quantité et bouton d'ajout au panier */}
            <div className="modal-order-panel">
              <div className="modal-qty-container">
                <label htmlFor="modal-qty-input" className="modal-qty-label">
                  Quantité souhaitée :
                </label>
                <div className="rental-qty-controls modal-stepper">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Diminuer la quantité"
                  >
                    −
                  </button>
                  <input
                    id="modal-qty-input"
                    type="number"
                    min="1"
                    max="500"
                    value={qty}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQty(clampQty(Number.isNaN(val) ? 1 : val));
                    }}
                    className="modal-qty-field"
                    aria-label="Quantité"
                  />
                  <button
                    type="button"
                    onClick={() => setQty((q) => clampQty(q + 1))}
                    aria-label="Augmenter la quantité"
                  >
                    +
                  </button>
                </div>
              </div>

              {price > 0 && (
                <div className="modal-subtotal-estimation">
                  <span>Estimation pour {qty} {product.unit || "pièce"}{qty > 1 ? "s" : ""} :</span>
                  <strong>{totalPrice.toFixed(2)} €</strong>
                </div>
              )}

              <div className="modal-action-buttons">
                <button
                  type="button"
                  className={`button modal-add-cart-btn ${
                    isAdded ? "button-forest is-added" : "button-gold"
                  }`}
                  onClick={handleAddToCart}
                >
                  {isAdded ? (
                    <>
                      <CheckIcon width={18} height={18} />
                      <span>Ajouté au panier avec succès !</span>
                    </>
                  ) : (
                    <>
                      <CartIcon width={18} height={18} />
                      <span>Ajouter {qty} au panier / devis</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="button button-outline-ink modal-view-cart-btn"
                  onClick={() => {
                    onClose();
                    openCart();
                  }}
                >
                  Voir mon panier ({itemCount}) <ArrowRight />
                </button>
              </div>
            </div>

            {/* Engagements et réassurance */}
            <div className="modal-guarantees">
              <div className="guarantee-row">
                <TruckIcon className="guarantee-icon" />
                <div>
                  <strong>Livraison & reprise sur mesure</strong>
                  <span>Directement sur le lieu de votre événement en Belgique & pays voisins.</span>
                </div>
              </div>
              <div className="guarantee-row">
                <SparklesIcon className="guarantee-icon" />
                <div>
                  <strong>Qualité & propreté irréprochable</strong>
                  <span>Chaque pièce est méticuleusement nettoyée et vérifiée avant départ.</span>
                </div>
              </div>
              <div className="guarantee-row">
                <CompassIcon className="guarantee-icon" />
                <div>
                  <strong>Conseil scénographique personnalisé</strong>
                  <span>Accompagnement dans le choix du mobilier et l’agencement de salle.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
