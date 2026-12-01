"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { quoteStatusClass, quoteStatuses, type QuoteRequest, type QuoteStatus } from "@/types/quote";
import { stripLocationPrefix } from "@/utils/catalog-groups";

const dateFormat = new Intl.DateTimeFormat("fr-BE", { day: "2-digit", month: "long", year: "numeric" });
const timeFormat = new Intl.DateTimeFormat("fr-BE", { hour: "2-digit", minute: "2-digit" });

const formatDate = (value: string | null) => {
  if (!value) return null;
  const parsed = new Date(value.length <= 10 ? `${value}T12:00:00` : value);
  return Number.isNaN(parsed.getTime()) ? value : dateFormat.format(parsed);
};

const formatReceived = (value: string) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "" : `${dateFormat.format(parsed)} à ${timeFormat.format(parsed)}`;
};

const whatsappNumber = (phone: string) => {
  const digits = phone.replace(/[^\d]/g, "");
  return digits.startsWith("0") ? `32${digits.slice(1)}` : digits;
};

export function QuoteLeads({
  initialQuotes,
  onQuotesChange,
}: {
  initialQuotes: QuoteRequest[];
  onQuotesChange?: (quotes: QuoteRequest[]) => void;
}) {
  const [quotes, setQuotesState] = useState(initialQuotes);
  const quotesRef = useRef(quotes);
  const setQuotes = (update: QuoteRequest[] | ((current: QuoteRequest[]) => QuoteRequest[])) => {
    const next = typeof update === "function" ? update(quotesRef.current) : update;
    quotesRef.current = next;
    setQuotesState(next);
    onQuotesChange?.(next);
  };
  const [status, setStatus] = useState("");
  const [pendingDelete, setPendingDelete] = useState<QuoteRequest | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel("admin-quotes-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "quote_requests" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const newQuote = payload.new as QuoteRequest;
            setQuotes((current) => {
              if (current.some((q) => q.id === newQuote.id)) return current;
              return [newQuote, ...current];
            });
            setStatus(`Nouvelle demande reçue de ${newQuote.full_name} !`);
          } else if (payload.eventType === "UPDATE") {
            const updatedQuote = payload.new as QuoteRequest;
            setQuotes((current) =>
              current.map((q) => (q.id === updatedQuote.id ? updatedQuote : q)),
            );
          } else if (payload.eventType === "DELETE") {
            const deletedId = (payload.old as { id: string }).id;
            setQuotes((current) => current.filter((q) => q.id !== deletedId));
          }
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const changeStatus = async (quote: QuoteRequest, next: QuoteStatus) => {
    setStatus("Mise à jour…");
    const supabase = createClient();
    const { data, error } = await supabase.from("quote_requests").update({ status: next }).eq("id", quote.id).select().single();
    if (error) { setStatus(error.message); return; }
    if (data) setQuotes((current) => current.map((entry) => entry.id === quote.id ? data as QuoteRequest : entry));
    setStatus("Statut mis à jour.");
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    const supabase = createClient();
    const { error } = await supabase.from("quote_requests").delete().eq("id", pendingDelete.id);
    if (error) {
      setStatus(error.message);
      setDeleting(false);
      return;
    }
    setQuotes((current) => current.filter(({ id }) => id !== pendingDelete.id));
    setStatus("Demande supprimée.");
    setPendingDelete(null);
    setDeleting(false);
  };

  return <>
    <section className="library">
      <div className="admin-toolbar">
        <div>
          <h2>Demandes de devis</h2>
          <p>Les formulaires envoyés depuis le site apparaissent ici en temps réel. Changez le statut ou répondez en un clic.</p>
        </div>
        <span className="admin-count">{quotes.length} demande{quotes.length > 1 ? "s" : ""}</span>
      </div>
      {status && <p aria-live="polite" className="admin-status">{status}</p>}
      {quotes.length === 0 ? (
        <div className="leads-empty">Aucune demande pour le moment. Les formulaires remplis depuis la page « Demander un devis » apparaîtront ici.</div>
      ) : (
        <div className="leads">
          {quotes.map((quote) => {
            const waReplyText = encodeURIComponent(
              `Bonjour ${quote.full_name.split(" ")[0]}, c'est Nguenda Event suite à votre demande de devis pour votre ${quote.event_type.toLowerCase()}${quote.event_date ? ` le ${formatDate(quote.event_date)}` : ""}. Êtes-vous disponible pour en échanger ?`,
            );

            return (
              <article className="lead-card" key={quote.id}>
                <div className="lead-head">
                  <div>
                    <h3>{quote.full_name}</h3>
                    <p>{quote.event_type} — reçu le {formatReceived(quote.created_at)}</p>
                  </div>
                  <span className={`lead-badge ${quoteStatusClass(quote.status)}`}>{quote.status}</span>
                </div>
                <div className="lead-meta">
                  <div className="lead-meta-full"><span>Email</span><strong><a href={`mailto:${quote.email}`}>{quote.email}</a></strong></div>
                  <div className="lead-meta-full"><span>Téléphone</span><strong><a href={`tel:${quote.phone}`}>{quote.phone}</a></strong></div>
                  <div><span>Date souhaitée</span><strong>{formatDate(quote.event_date) || "Non précisée"}</strong></div>
                  <div><span>Lieu</span><strong>{quote.location || "Non précisé"}</strong></div>
                  <div><span>Invités</span><strong>{quote.guests ? `${quote.guests} personnes` : "Non précisé"}</strong></div>
                  <div><span>Budget</span><strong>{quote.budget || "Non précisé"}</strong></div>
                  <div className="lead-meta-full"><span>Réponse souhaitée par</span><strong>{quote.contact_preference}</strong></div>
                </div>
                {quote.total_amount !== null && quote.total_amount !== undefined && quote.total_amount > 0 && (
                  <div className="lead-cart-total-badge">
                    <span>Total panier estimé :</span>
                    <strong>{quote.total_amount.toFixed(2)} €</strong>
                  </div>
                )}
                {quote.cart_items && quote.cart_items.length > 0 && (
                  <div className="lead-cart-table">
                    <h4>Matériel réservé ({quote.cart_items.length} références) :</h4>
                    <ul>
                      {quote.cart_items.map((item, idx) => (
                        <li key={idx}>
                          <span className="cart-item-qty">{item.quantity}x</span>
                          <span className="cart-item-title">{stripLocationPrefix(item.title)}</span>
                          <span className="cart-item-subtotal">
                            {(item.price * item.quantity).toFixed(2)} €
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {quote.services && quote.services.length > 0 && (
                  <div className="lead-tags">{quote.services.map((service) => <span key={service}>{service}</span>)}</div>
                )}
                {quote.message && !quote.message.includes("[inspiration]") && <p className="lead-message">{quote.message}</p>}
                {quote.message && quote.message.includes("[inspiration]") && (
                  <>
                    <p className="lead-message">{quote.message.split("[inspiration]")[0]}</p>
                    <div className="lead-inspiration">
                      {quote.message
                        .split("[inspiration]")[1]
                        ?.split("[/inspiration]")[0]
                        .split("\n")
                        .filter((line) => line.includes("data:image"))
                        .map((line) => {
                          const [name, src] = line.split("|");
                          if (!src) return null;
                          return <figure key={name}><img alt={name} src={src} /><figcaption>{name}</figcaption></figure>;
                        })}
                    </div>
                  </>
                )}
                <div className="lead-actions">
                  <div className="lead-status-select-wrap">
                    <label className="lead-status-label" htmlFor={`status-${quote.id}`}>Statut</label>
                    <select id={`status-${quote.id}`} onChange={(event) => changeStatus(quote, event.target.value as QuoteStatus)} value={quote.status}>
                      {quoteStatuses.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </div>
                  <div className="lead-action-buttons">
                    <a className="lead-btn-whatsapp" href={`https://wa.me/${whatsappNumber(quote.phone)}?text=${waReplyText}`} rel="noreferrer" target="_blank">
                      💬 WhatsApp
                    </a>
                    <a className="small-button" href={`mailto:${quote.email}?subject=${encodeURIComponent(`Votre demande de devis — ${quote.event_type}`)}`}>
                      ✉️ Email
                    </a>
                    <button className="small-button danger" onClick={() => setPendingDelete(quote)} type="button">
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
    <ConfirmDialog
      busy={deleting}
      message={`La demande de ${pendingDelete?.full_name} sera définitivement retirée de votre espace.`}
      onCancel={() => { if (!deleting) setPendingDelete(null); }}
      onConfirm={confirmDelete}
      open={Boolean(pendingDelete)}
      title="Supprimer cette demande ?"
    />
  </>;
}
