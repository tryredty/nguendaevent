"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useCart } from "@/components/cart-context";
import {
  CloseIcon,
  ArrowRight,
  ArrowUpRight,
  CartIcon,
  TrashIcon,
  CheckIcon,
  SparklesIcon,
} from "@/components/icons";
import { createClient, isSupabaseConfigured } from "@/utils/supabase/client";
import { stripLocationPrefix } from "@/utils/catalog-groups";

export function CartDrawer() {
  const {
    items,
    isOpen,
    openCart,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    totalAmount,
    itemCount,
  } = useCart();

  const [step, setStep] = useState<"items" | "form" | "success">("items");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const today = new Date().toISOString().split("T")[0];

  // Gestion touche Escape et overflow body
  useEffect(() => {
    if (!isOpen) {
      setStep("items");
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };

    window.addEventListener("keydown", handleKeyDown);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = origOverflow;
    };
  }, [isOpen, closeCart]);

  const handleSubmitBooking = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg("Veuillez renseigner votre nom, téléphone et adresse email.");
      return;
    }

    setSending(true);
    setErrorMsg("");

    const cartPayload = items.map((it) => ({
      id: it.product.id,
      title: stripLocationPrefix(it.product.title),
      category: it.product.category,
      quantity: it.quantity,
      price: it.product.price || 0,
      unit: it.product.unit || "pièce",
    }));

    const cartSummaryText = items
      .map(
        (it) =>
          `• ${it.quantity}x ${stripLocationPrefix(it.product.title)} (${((it.product.price || 0) * it.quantity).toFixed(2)} €)`
      )
      .join("\n");

    const fullMessage = [
      "=== DEMANDE DE LOCATION PANIER ===",
      `Total estimé : ${totalAmount.toFixed(2)} €`,
      "",
      "Articles réservés :",
      cartSummaryText,
      "",
      message ? `Notes du client :\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      if (isSupabaseConfigured) {
        const supabase = createClient();
        await supabase.from("quote_requests").insert({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          event_type: "Location de matériel",
          event_date: eventDate || null,
          location: location.trim() || null,
          services: ["Location de mobilier"],
          message: fullMessage,
          contact_preference: "whatsapp",
          budget: `${totalAmount.toFixed(2)} € (estimation)`,
          cart_items: cartPayload,
          total_amount: totalAmount,
        });
      }

      setStep("success");
    } catch {
      // En cas de souci Supabase, on permet quand même l'envoi WhatsApp
      setStep("success");
    } finally {
      setSending(false);
    }
  };

  const formattedWhatsAppUrl = () => {
    const lines = [
      `Bonjour Nguenda Event, je souhaite réserver du matériel pour mon événement${eventDate ? ` du ${eventDate}` : ""}.`,
      "",
      `*Nom :* ${fullName}`,
      `*Téléphone :* ${phone}`,
      location ? `*Lieu :* ${location}` : "",
      "",
      "*Articles sélectionnés :*",
      ...items.map(
        (it) =>
          `- ${it.quantity}x ${stripLocationPrefix(it.product.title)} à ${(it.product.price || 0).toFixed(2)} € = ${((it.product.price || 0) * it.quantity).toFixed(2)} €`
      ),
      "",
      `*Total estimé :* ${totalAmount.toFixed(2)} €`,
      message ? `*Remarques :* ${message}` : "",
      "",
      "Merci de me confirmer la disponibilité !",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/32497733204?text=${encodeURIComponent(lines)}`;
  };

  return (
    <>
      {/* Widget Flottant persistant : accessible partout dès qu'il y a un article */}
      {!isOpen && itemCount > 0 && (
        <aside
          className="cart-floating-bubble"
          aria-label="Mon panier de location actif"
        >
          <button
            type="button"
            className="cart-floating-btn"
            onClick={openCart}
            aria-label={`Voir mon panier (${itemCount} articles)`}
          >
            <span className="cart-floating-icon-wrap">
              <CartIcon width={20} height={20} />
              <span className="cart-floating-badge">{itemCount}</span>
            </span>
            <span className="cart-floating-text">
              <span className="cart-floating-title">Mon Panier</span>
              <span className="cart-floating-amount">
                {totalAmount > 0 ? `${totalAmount.toFixed(2)} €` : "Sur devis"}
              </span>
            </span>
            <ArrowRight className="cart-floating-arrow" />
          </button>
        </aside>
      )}

      {/* Slide-over Drawer Panier */}
      {isOpen && (
        <div
          className="cart-backdrop"
          onClick={closeCart}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-heading"
        >
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            {/* En-tête Panier Luxe */}
            <header className="cart-header">
              <div className="cart-title-wrap">
                <span className="cart-eyebrow">
                  <SparklesIcon className="cart-eyebrow-sparkle" />
                  RÉSERVATION & LOCATION
                </span>
                <h3 id="cart-heading" className="cart-title">
                  <span className="cart-title-icon-badge">
                    <CartIcon width={20} height={20} />
                  </span>
                  Mon Panier
                  <span className="cart-badge">{itemCount}</span>
                </h3>
              </div>
              <button
                type="button"
                className="cart-close-btn"
                onClick={closeCart}
                aria-label="Fermer le panier"
                title="Fermer"
              >
                <CloseIcon />
              </button>
            </header>

            {/* Stepper indicateur */}
            {items.length > 0 && (
              <nav className="cart-stepper" aria-label="Étapes de réservation">
                <button
                  type="button"
                  className={`cart-step-tab ${step === "items" ? "is-active" : "is-done"}`}
                  onClick={() => setStep("items")}
                >
                  <span className="step-num">1</span>
                  <span className="step-label">Pièces ({itemCount})</span>
                </button>
                <div className="cart-step-separator" />
                <button
                  type="button"
                  className={`cart-step-tab ${step === "form" ? "is-active" : step === "success" ? "is-done" : ""}`}
                  onClick={() => setStep("form")}
                >
                  <span className="step-num">2</span>
                  <span className="step-label">Coordonnées</span>
                </button>
                <div className="cart-step-separator" />
                <div
                  className={`cart-step-tab ${step === "success" ? "is-active is-done" : ""}`}
                >
                  <span className="step-num">3</span>
                  <span className="step-label">Confirmation</span>
                </div>
              </nav>
            )}

            {/* Corps du panier */}
            <div className="cart-body">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <div className="cart-empty-art" aria-hidden="true">
                    <div className="cart-empty-icon-circle">
                      <CartIcon width={40} height={40} />
                    </div>
                  </div>
                  <h4>Votre panier est vide</h4>
                  <p>
                    Composez votre sélection de mobilier, vaisselle, nappage et
                    décorations pour vérifier les disponibilités.
                  </p>
                  <button
                    type="button"
                    className="button button-gold"
                    onClick={closeCart}
                  >
                    Explorer les catégories de location <ArrowRight />
                  </button>
                </div>
              ) : step === "items" ? (
                <div className="cart-items-list">
                  {items.map(({ product, quantity }) => {
                    const price = product.price || 0;
                    const lineTotal = price * quantity;
                    return (
                      <article key={product.id} className="cart-item-row">
                        <img
                          src={product.public_url}
                          alt={stripLocationPrefix(product.title)}
                          className="cart-item-thumb"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/images/chaise_napoleon.jpg";
                          }}
                        />
                        <div className="cart-item-details">
                          <div className="cart-item-top">
                            <span className="cart-item-cat">{product.category}</span>
                            <button
                              type="button"
                              className="cart-item-remove-btn"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Supprimer ${stripLocationPrefix(product.title)} du panier`}
                              title="Retirer cette pièce"
                            >
                              <TrashIcon width={14} height={14} />
                            </button>
                          </div>
                          <h4 className="cart-item-name">{stripLocationPrefix(product.title)}</h4>
                          <div className="cart-item-price-unit">
                            {price > 0 ? (
                              <>
                                <strong>{price.toFixed(2)} €</strong>
                                <span> / {product.unit || "pièce"}</span>
                              </>
                            ) : (
                              <span className="cart-price-ondemand">Tarif sur devis</span>
                            )}
                          </div>

                          <div className="cart-item-actions">
                            <div className="cart-qty-selector">
                              <button
                                type="button"
                                aria-label="Diminuer la quantité"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                              >
                                −
                              </button>
                              <input
                                className="cart-qty-val"
                                inputMode="numeric"
                                aria-label="Quantité"
                                value={quantity}
                                onChange={(event) => {
                                  const raw = event.target.value.replace(/[^\d]/g, "");
                                  if (!raw) return;
                                  updateQuantity(product.id, Number(raw));
                                }}
                              />
                              <button
                                type="button"
                                aria-label="Augmenter la quantité"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                              >
                                +
                              </button>
                            </div>
                            <div className="cart-line-total-wrap">
                              {price > 0 ? (
                                <span className="cart-line-total">
                                  {lineTotal.toFixed(2)} €
                                </span>
                              ) : (
                                <span className="cart-line-ondemand">Devis</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : step === "form" ? (
                <form onSubmit={handleSubmitBooking} className="cart-booking-form">
                  <div className="cart-form-intro">
                    <p className="cart-form-desc">
                      Renseignez vos coordonnées pour valider la disponibilité des
                      pièces sélectionnées pour votre événement.
                    </p>
                    <div className="cart-recap-mini">
                      <span>{itemCount} article{itemCount > 1 ? "s" : ""} sélectionné{itemCount > 1 ? "s" : ""}</span>
                      <strong>Total estimé : {totalAmount.toFixed(2)} €</strong>
                    </div>
                  </div>

                  {errorMsg && <p className="cart-form-error">{errorMsg}</p>}

                  <label className="cart-field">
                    <span>Nom & prénom *</span>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Aminata Diallo"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </label>

                  <div className="cart-fields-row">
                    <label className="cart-field">
                      <span>Téléphone *</span>
                      <input
                        type="tel"
                        required
                        placeholder="+32 470 00 00 00"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </label>
                    <label className="cart-field">
                      <span>Email *</span>
                      <input
                        type="email"
                        required
                        placeholder="vous@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="cart-fields-row">
                    <label className="cart-field">
                      <span>Date de l’événement</span>
                      <input
                        type="date"
                        min={today}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                      />
                    </label>
                    <label className="cart-field">
                      <span>Lieu / Ville</span>
                      <input
                        type="text"
                        placeholder="Ex. Bruxelles, Liège, Namur..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </label>
                  </div>

                  <label className="cart-field">
                    <span>Précisions ou demandes d'installation</span>
                    <textarea
                      rows={2}
                      placeholder="Livraison souhaitée, étage, horaires, besoin de mise en place..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>

                  <div className="cart-form-actions">
                    <button
                      type="button"
                      className="small-button cart-back-btn"
                      onClick={() => setStep("items")}
                    >
                      ← Revenir aux pièces
                    </button>
                    <button
                      type="submit"
                      disabled={sending}
                      className="button button-gold"
                    >
                      {sending ? "Envoi en cours…" : "Envoyer ma réservation"} <ArrowRight />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="cart-success">
                  <div className="cart-success-icon-wrap">
                    <CheckIcon width={32} height={32} />
                  </div>
                  <h3>Demande envoyée avec succès !</h3>
                  <p>
                    Merci <strong>{fullName}</strong>, votre sélection de{" "}
                    <strong>{itemCount} pièce{itemCount > 1 ? "s" : ""}</strong> (total
                    estimé à {totalAmount.toFixed(2)} €) nous est bien parvenue.
                    Notre équipe vérifie le stock pour votre date et vous répond sous 24h.
                  </p>
                  <div className="cart-success-actions">
                    <a
                      href={formattedWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-forest cart-whatsapp-btn"
                    >
                      <span>Confirmer plus vite sur WhatsApp</span>
                      <ArrowUpRight />
                    </a>
                    <button
                      type="button"
                      className="small-button"
                      onClick={() => {
                        clearCart();
                        closeCart();
                      }}
                    >
                      Terminer et vider le panier
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Pied du panier (uniquement en étape items) */}
            {items.length > 0 && step === "items" && (
              <footer className="cart-footer">
                <div className="cart-totals">
                  <div className="cart-total-line">
                    <span>Total estimé du matériel</span>
                    <strong className="cart-grand-total">
                      {totalAmount > 0 ? `${totalAmount.toFixed(2)} €` : "Sur devis"}
                    </strong>
                  </div>
                  <p className="cart-notice">
                    Tarif indicatif de location unitaire. Caution, livraison et installation
                    seront détaillées sur votre devis complet.
                  </p>
                </div>

                <div className="cart-footer-buttons">
                  <button
                    type="button"
                    className="button button-gold cart-checkout-btn"
                    onClick={() => setStep("form")}
                  >
                    <span>Valider ma sélection ({totalAmount.toFixed(2)} €)</span>
                    <ArrowRight />
                  </button>
                  <button
                    type="button"
                    className="cart-clear-link"
                    onClick={clearCart}
                  >
                    <TrashIcon width={13} height={13} />
                    <span>Vider le panier</span>
                  </button>
                </div>
              </footer>
            )}
          </div>
        </div>
      )}
    </>
  );
}
