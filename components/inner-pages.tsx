"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  CloseIcon,
  CompassIcon,
  EyeIcon,
  SparklesIcon,
  TruckIcon,
} from "@/components/icons";
import { LiveCatalogue } from "@/components/live-catalogue";
import { LiveGallery } from "@/components/live-gallery";
import { QuoteForm } from "@/components/quote-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  DECORATION_EVENT_TYPES,
  MAIN_ACTIVITIES,
  RENTAL_MENU_CATEGORIES,
  type DecorationEventCategory,
  type PrestationCategory,
  type PrestationRealisation,
  type RentalCategoryShowcase,
} from "@/data/prestations";
import type { CategorySectionConfig } from "@/data/catalog-products";

function EventCategoryIcon({ type }: { type: DecorationEventCategory["icon"] }) {
  switch (type) {
    case "rings":
      return (
        <svg width="24" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="14" r="6" />
          <circle cx="18" cy="14" r="6" />
          <path d="M8.5 5.5 10 8l1.5-2.5L10 3.5z" />
        </svg>
      );
    case "cake":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
          <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
          <path d="M2 21h20" />
          <path d="M7 8v3M12 8v3M17 8v3" />
          <path d="M7 4h.01M12 4h.01M17 4h.01" />
        </svg>
      );
    case "cross":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 3h4v5h5v4h-5v9h-4v-9H5V8h5V3z" />
        </svg>
      );
    case "heart":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    case "briefcase":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path d="M2 12h20" />
        </svg>
      );
  }
}

function CalendarQuoteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </svg>
  );
}

function PageHero({
  eyebrow,
  title,
  accent,
  image,
  description,
  backHref = "/",
  backLabel = "Retour à l’accueil",
  ctaHref,
  ctaLabel,
  className = "",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  image: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
}) {
  return (
    <section className={`inner-hero inner-hero-compact ${className}`.trim()}>
      <img alt="" decoding="async" src={image} />
      <div className="inner-hero-shade" />
      <div className="inner-hero-copy">
        <a className="hero-back" href={backHref}>
          <ArrowLeft /> {backLabel}
        </a>
        {eyebrow ? <p className="eyebrow light">{eyebrow}</p> : null}
        <h1>
          {title}
          {accent ? (
            <>
              <br />
              <i>{accent}</i>
            </>
          ) : null}
        </h1>
        {description && <p className="inner-hero-desc">{description}</p>}
        {ctaHref && ctaLabel && (
          <div className="inner-hero-actions">
            <a className="button button-gold" href={ctaHref}>
              {ctaLabel} <ArrowUpRight />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          accent="quatre activités."
          eyebrow="NOS PRESTATIONS"
          image="/images/photo_galerie3.jpg"
          title="Découvrez nos"
          description="Cliquez sur l’activité qui vous intéresse pour consulter le détail de nos services et nos photos."
        />

        {/* 1. LES 4 RUBRIQUES CLIQUABLES */}
        <section className="services-overview-section section">
          <div className="section-heading centered" data-reveal>
            <p className="eyebrow">NOS QUATRE ACTIVITÉS</p>
            <h2>
              Un accompagnement complet
              <br />
              <i>pour votre événement.</i>
            </h2>
          </div>

          <div className="prestations-four-grid" data-reveal>
            {MAIN_ACTIVITIES.map((activity) => (
              <a
                key={activity.id}
                href={activity.href}
                className="prestation-overview-card"
              >
                <div className="prestation-overview-media">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    decoding="async"
                  />
                  <span className="prestation-overview-num">{activity.number}</span>
                </div>
                <div className="prestation-overview-body">
                  <h3>{activity.title}</h3>
                  <p>{activity.shortDesc}</p>
                  <span className="prestation-overview-link">
                    Consulter cette prestation <ArrowRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 2. LE BLOOM BAR (EXCLUSIVEMENT CONSACRÉ AUX FLEURS) */}
        <section className="gourmet section page-gourmet compact-gourmet" id="bloom-bar">
          <div className="gourmet-image bloom-photo" data-reveal>
            <img
              alt="Le Bloom Bar — Bar à fleurs Nguenda Event"
              decoding="async"
              src="/images/bloom_bar.jpg"
            />
            <span className="gourmet-badge">ANIMATION FLORALE SIGNATURE</span>
          </div>
          <div className="gourmet-copy delay-1" data-reveal>
            <p className="eyebrow">LE BLOOM BAR</p>
            <h2>
              Un bar à fleurs fraîches
              <br />
              <i>pour vos invités.</i>
            </h2>
            <p>
              Un bar à fleurs où chaque invité compose son bouquet à emporter.
            </p>
            <div className="gourmet-items">
              <span>Bar à fleurs fraîches</span>
              <span>Bouquets personnalisés</span>
              <span>Animation florale</span>
              <span>Souvenir pour vos invités</span>
            </div>
            <a
              className="button button-forest"
              href={`/devis?service=${encodeURIComponent(
                "Le Bloom Bar"
              )}&prestation=${encodeURIComponent("Le Bloom Bar")}`}
            >
              Demander un devis Bloom Bar <ArrowUpRight />
            </a>
          </div>
        </section>

        {/* 3. BOUTON DEVIS & COORDONNÉES */}
        <section className="prestation-clean-cta-section">
          <div className="prestation-clean-cta-inner">
            <h2>Besoin d’un conseil ou d’un devis sur mesure ?</h2>
            <a className="deco-gold-pill-cta" href="/devis">
              <CalendarQuoteIcon />
              <span>Demander un devis</span>
              <ArrowRight />
            </a>
            <div className="prestation-clean-coords">
              <a href="tel:+32497733204">+32 497 73 32 04</a>
              <span>·</span>
              <a href="mailto:contact@nguendaevent.com">contact@nguendaevent.com</a>
              <span>·</span>
              <span>Belgique &amp; pays voisins</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function DecorationPersonnaliseeView({
  prestation,
}: {
  prestation: PrestationCategory;
}) {
  const [lightboxItem, setLightboxItem] = useState<PrestationRealisation | null>(null);
  const quoteUrl = `/devis?service=${encodeURIComponent("Décoration personnalisée")}`;

  return (
    <>
      <SiteHeader />
      <main className="deco-custom-page">
        {/* 1 & 2. BELLE PHOTO DE PRÉSENTATION + TITRE + COURTE DESCRIPTION */}
        <section className="deco-banner">
          <img
            alt="Décoration personnalisée Nguenda Event"
            className="deco-banner-bg"
            decoding="async"
            src="/images/realisation_arche_fuchsia2.jpg"
          />
          <div className="deco-banner-overlay" />
          <div className="deco-banner-content">
            <a className="hero-back" href="/prestations">
              <ArrowLeft /> Nos prestations
            </a>
            <h1>
              Décoration
              <br />
              <i>personnalisée</i>
            </h1>
            <div className="deco-banner-rule" aria-hidden="true" />
            <p className="deco-banner-desc">
              Nous créons des décorations uniques et élégantes, adaptées à vos envies, à votre thème et à votre budget.
            </p>
          </div>
        </section>

        {/* 3. LES 5 CATÉGORIES D'ÉVÉNEMENTS SUR UNE SEULE PAGE */}
        <section className="deco-events-section">
          <div className="deco-ornament-heading">
            <span className="deco-ornament-line" aria-hidden="true" />
            <h2>Nos décorations par type d’événement</h2>
            <span className="deco-ornament-line" aria-hidden="true" />
          </div>

          <div className="deco-events-grid">
            {DECORATION_EVENT_TYPES.map((ev) => (
                <a
                  key={ev.id}
                  href={`/prestations/evenement/${ev.id}`}
                  className="deco-event-card"
                  aria-label={`${ev.title} — voir la décoration`}
                >
                  <div className="deco-event-photo">
                    <img src={ev.image} alt={ev.title} decoding="async" />
                  </div>
                  <div className="deco-event-bar">
                    <span className="deco-event-icon" aria-hidden="true">
                      <EventCategoryIcon type={ev.icon} />
                    </span>
                    <span className="deco-event-title">{ev.title}</span>
                    <span className="deco-event-chevron" aria-hidden="true">
                      ›
                    </span>
                  </div>
                </a>
            ))}
          </div>
        </section>

        {/* 4. QUELQUES PHOTOS DE NOS RÉALISATIONS */}
        <section className="deco-realisations-section">
          <div className="deco-ornament-heading">
            <span className="deco-ornament-line" aria-hidden="true" />
            <h2>Aperçu de nos réalisations</h2>
            <span className="deco-ornament-line" aria-hidden="true" />
          </div>

          <div className="deco-realisations-four-grid">
            {prestation.realisations.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                className="deco-realisation-thumb"
                onClick={() => setLightboxItem(item)}
                aria-label={`Agrandir : ${item.title}`}
              >
                <img src={item.image} alt={item.title} decoding="async" />
                <span className="deco-realisation-zoom-badge">
                  <EyeIcon width={13} height={13} />
                </span>
              </button>
            ))}
          </div>

          <div className="deco-bottom-cta-wrap">
            <a className="button button-outline-ink" href="/galerie">
              Voir toutes nos réalisations <ArrowRight />
            </a>
          </div>

          {/* 5. BOUTON DEMANDER UN DEVIS & COORDONNÉES */}
          <div className="deco-bottom-cta-wrap">
            <a className="deco-gold-pill-cta" href={quoteUrl}>
              <CalendarQuoteIcon />
              <span>Demander un devis</span>
              <ArrowRight />
            </a>
            <div className="prestation-clean-coords">
              <a href="tel:+32497733204">+32 497 73 32 04</a>
              <span>·</span>
              <a href="mailto:contact@nguendaevent.com">contact@nguendaevent.com</a>
              <span>·</span>
              <span>Belgique &amp; pays voisins</span>
            </div>
          </div>
        </section>

        {lightboxItem && (
          <div
            aria-label={lightboxItem.title}
            aria-modal="true"
            className="lightbox-overlay"
            onClick={() => setLightboxItem(null)}
            role="dialog"
          >
            <div
              className="lightbox-dialog"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="lightbox-header">
                <div className="lightbox-meta">
                  <span className="lightbox-category">Décoration personnalisée</span>
                  <h3 className="lightbox-title">{lightboxItem.title}</h3>
                </div>
                <div className="lightbox-controls">
                  <button
                    aria-label="Fermer la vue agrandie"
                    className="lightbox-close"
                    onClick={() => setLightboxItem(null)}
                    type="button"
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>
              <div className="lightbox-stage">
                <div className="lightbox-media-wrapper">
                  <img
                    alt={lightboxItem.title}
                    className="lightbox-media"
                    src={lightboxItem.image}
                  />
                </div>
              </div>
              <div className="lightbox-footer">
                <a className="button button-gold lightbox-cta" href={quoteUrl}>
                  Demander un devis <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

export function PrestationDetailPage({
  prestation,
}: {
  prestation: PrestationCategory;
}) {
  const [lightboxItem, setLightboxItem] = useState<PrestationRealisation | null>(null);

  if (prestation.slug === "decoration-personnalisee") {
    return <DecorationPersonnaliseeView prestation={prestation} />;
  }

  const quoteUrl = `/devis?service=${encodeURIComponent(
    prestation.quoteServiceParam
  )}&prestation=${encodeURIComponent(
    prestation.quotePrestationParam
  )}&event=${encodeURIComponent(prestation.quoteEventParam)}`;

  const isServiceSalle = prestation.slug === "service-en-salle";
  const quoteBlock = (
    <div className="deco-bottom-cta-wrap">
      <a className="deco-gold-pill-cta" href={quoteUrl}>
        <CalendarQuoteIcon />
        <span>Demander un devis</span>
        <ArrowRight />
      </a>
      <div className="prestation-clean-coords">
        <a href="tel:+32497733204">+32 497 73 32 04</a>
        <span>·</span>
        <a href="mailto:contact@nguendaevent.com">contact@nguendaevent.com</a>
        <span>·</span>
        <span>Belgique &amp; pays voisins</span>
      </div>
    </div>
  );

  return (
    <>
      <SiteHeader />
      <main className={`prestation-streamlined-page${isServiceSalle ? " service-salle-page" : ""}`}>
        {/* 1. BELLE PHOTO DE PRÉSENTATION AVEC LE TITRE DU SERVICE */}
        <section className={`deco-banner${isServiceSalle ? " deco-banner-service" : ""}`}>
          <img
            alt={prestation.title}
            className="deco-banner-bg"
            decoding="async"
            src={prestation.heroImage}
          />
          <div className="deco-banner-overlay" />
          <div className="deco-banner-content">
            <a className="hero-back" href="/prestations">
              <ArrowLeft /> Nos prestations
            </a>
            <p className="eyebrow light">{prestation.eyebrow}</p>
            <h1>
              {prestation.title}
              <br />
              <i>{prestation.heroAccent}</i>
            </h1>
            {/* 2. COURTE DESCRIPTION EXPLIQUANT CE QUE NOUS PROPOSONS */}
            <div className="deco-banner-rule" aria-hidden="true" />
            <p className="deco-banner-desc">{prestation.description}</p>
          </div>
        </section>

        {/* 3. LES DIFFÉRENTES PRESTATIONS INCLUSES OU DISPONIBLES, PRÉSENTÉES CLAIREMENT */}
        <section className={`prestation-included-section section${isServiceSalle ? " service-offers-two" : ""}`}>
          <div className="deco-ornament-heading">
            <span className="deco-ornament-line" aria-hidden="true" />
            <h2>Les prestations proposées</h2>
            <span className="deco-ornament-line" aria-hidden="true" />
          </div>

          <div className="prestation-included-grid">
            {prestation.servicesProposed.map((srv, idx) => (
              <article key={srv.title} className="prestation-included-card">
                <div className="prestation-included-header">
                  <span className="prestation-included-check">
                    <CheckIcon width={16} height={16} />
                  </span>
                  <span className="prestation-included-num">0{idx + 1}</span>
                </div>
                <h3>{srv.title}</h3>
                <p>{srv.description}</p>
              </article>
            ))}
          </div>
        </section>

        {isServiceSalle ? quoteBlock : null}

        {/* 4. QUELQUES PHOTOS ILLUSTRANT NOTRE TRAVAIL (4 PHOTOS) */}
        <section className="deco-realisations-section">
          <div className="deco-ornament-heading">
            <span className="deco-ornament-line" aria-hidden="true" />
            <h2>Aperçu en images</h2>
            <span className="deco-ornament-line" aria-hidden="true" />
          </div>

          <div className="deco-realisations-four-grid">
            {prestation.realisations.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                className="deco-realisation-thumb"
                onClick={() => setLightboxItem(item)}
                aria-label={`Agrandir : ${item.title}`}
              >
                <img src={item.image} alt={item.title} decoding="async" />
                <span className="deco-realisation-zoom-badge">
                  <EyeIcon width={13} height={13} />
                </span>
              </button>
            ))}
          </div>

          {isServiceSalle ? null : quoteBlock}
        </section>

        {lightboxItem && (
          <div
            aria-label={lightboxItem.title}
            aria-modal="true"
            className="lightbox-overlay"
            onClick={() => setLightboxItem(null)}
            role="dialog"
          >
            <div
              className="lightbox-dialog"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="lightbox-header">
                <div className="lightbox-meta">
                  <span className="lightbox-category">{prestation.title}</span>
                  <h3 className="lightbox-title">{lightboxItem.title}</h3>
                </div>
                <div className="lightbox-controls">
                  <button
                    aria-label="Fermer la vue agrandie"
                    className="lightbox-close"
                    onClick={() => setLightboxItem(null)}
                    type="button"
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>
              <div className="lightbox-stage">
                <div className="lightbox-media-wrapper">
                  <img
                    alt={lightboxItem.title}
                    className="lightbox-media"
                    src={lightboxItem.image}
                  />
                </div>
              </div>
              <div className="lightbox-footer">
                <a className="button button-gold lightbox-cta" href={quoteUrl}>
                  Demander un devis pour cette prestation <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

export function EventDecorationPage({
  event,
}: {
  event: DecorationEventCategory;
}) {
  const quoteUrl = `/devis?service=${encodeURIComponent(
    "Décoration personnalisée"
  )}&prestation=${encodeURIComponent(
    `Décoration personnalisée — ${event.title}`
  )}&event=${encodeURIComponent(event.quoteEventParam)}`;

  return (
    <>
      <SiteHeader />
      <main className="event-decoration-page">
        <section className="deco-banner deco-banner-short">
          <img alt="" className="deco-banner-bg" decoding="async" src={event.image} />
          <div className="deco-banner-overlay" />
          <div className="deco-banner-content">
            <a className="hero-back" href="/prestations/decoration-personnalisee">
              <ArrowLeft /> Décoration personnalisée
            </a>
            <h1>{event.title}</h1>
            <div className="deco-banner-rule" aria-hidden="true" />
            <p className="deco-banner-desc">{event.intro}</p>
          </div>
        </section>

        <section className="event-possibilities">
          <h2>
            {event.id === "mariage"
              ? "Nos prestations mariage"
              : event.id === "anniversaire"
                ? "Nos prestations anniversaire"
                : event.id === "bapteme"
                  ? "Nos prestations baptême"
                  : event.id === "fiancailles-ceremonies"
                    ? "Nos prestations fiançailles"
                    : event.id === "evenements-professionnels"
                      ? "Nos prestations événements professionnels"
                      : `Nos prestations ${event.title.toLowerCase()}`}
          </h2>
          <ul>
            {event.possibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="deco-gold-pill-cta" href={quoteUrl}>
            <CalendarQuoteIcon />
            <span>Demander un devis</span>
            <ArrowRight />
          </a>
        </section>

        <section className="deco-realisations-section">
          <div className="deco-ornament-heading">
            <span className="deco-ornament-line" aria-hidden="true" />
            <h2>Quelques réalisations</h2>
            <span className="deco-ornament-line" aria-hidden="true" />
          </div>
          <div className="event-photo-grid">
            {event.gallery.map((photo) => (
              <figure key={photo.image}>
                <img src={photo.image} alt={photo.caption} decoding="async" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export function CataloguePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          accent="pour votre réception."
          className="inner-hero-short"
          eyebrow="LOCATION DE MATÉRIEL"
          image="/images/table_ronde_bois.jpg"
          title="Tout notre catalogue"
        />
        <section className="rentals section page-catalogue">
          <div className="catalogue-trust-bar" data-reveal>
            <div className="trust-card">
              <div className="trust-icon">
                <TruckIcon />
              </div>
              <div>
                <h4>Livraison &amp; reprise sur le lieu de réception</h4>
                <p>Prise en charge logistique complète en Belgique et zones limitrophes.</p>
              </div>
            </div>
            <div className="trust-card">
              <div className="trust-icon">
                <SparklesIcon />
              </div>
              <div>
                <h4>Nettoyage et entretien inclus</h4>
                <p>Profitez pleinement de votre réception, nous nous chargeons du nettoyage à la restitution.</p>
              </div>
            </div>
            <div className="trust-card">
              <div className="trust-icon">
                <CompassIcon />
              </div>
              <div>
                <h4>Accompagnement et conseils d&apos;agencement</h4>
                <p>Conseils personnalisés sur le choix du mobilier, les quantités et le plan de salle.</p>
              </div>
            </div>
          </div>

          <LiveCatalogue />
          <div className="catalogue-strip" data-reveal>
            <span>Une demande particulière ?</span>
            <a
              className="button button-forest"
              href="/devis?service=Location%20de%20mat%C3%A9riel"
            >
              Recevoir un devis <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export function RentalCategoryPage({
  categoryConfig,
  showcase,
}: {
  categoryConfig: CategorySectionConfig;
  showcase?: RentalCategoryShowcase;
}) {
  const heroImg = showcase?.image?.startsWith("/")
    ? showcase.image
    : categoryConfig.image || "/images/table_one.jpg";

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          className="inner-hero-short catalog-hero"
          eyebrow=""
          title={showcase?.title || categoryConfig.title}
          accent=""
          image={heroImg}
          description={categoryConfig.subtitle}
          backHref="/catalogue"
          backLabel="Tout le catalogue"
        />

        <section className="rentals section page-catalogue">
          <LiveCatalogue
            initialCategory={categoryConfig.id}
            singleCategoryPage={true}
          />

          <div className="other-rental-categories" data-reveal>
            <div className="section-heading centered">
              <p className="eyebrow">PARCOURIR LE CATALOGUE</p>
              <h2>
                Autres catégories
                <br />
                <i>de matériel.</i>
              </h2>
            </div>
            <div className="other-category-grid">
              {RENTAL_MENU_CATEGORIES.filter((c) => c.id !== categoryConfig.id).map(
                (cat) => (
                  <a
                    key={cat.id}
                    href={cat.href}
                    className="other-category-card"
                    aria-label={cat.title}
                  >
                    <img src={cat.image} alt="" decoding="async" />
                    <h3>{cat.title}</h3>
                  </a>
                )
              )}
            </div>
          </div>

          <div className="catalogue-strip" data-reveal>
            <span>Besoin d’un pack complet ou de conseils sur les quantités ?</span>
            <a
              className="button button-forest"
              href={`/devis?service=${encodeURIComponent(
                "Location de matériel"
              )}&prestation=${encodeURIComponent(categoryConfig.title)}`}
            >
              Demander un devis sur mesure <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          accent="signés Nguenda."
          eyebrow="NOS RÉALISATIONS"
          image="/images/photo_galerie5.jpg"
          title="Des moments"
        />
        <section className="gallery section page-gallery">
          <div className="section-heading split" data-reveal>
            <div>
              <p className="eyebrow">NOS RÉALISATIONS</p>
              <h2>
                Chaque célébration,
                <br />
                <i>un univers.</i>
              </h2>
            </div>
            <p>
              Explorez nos dernières réalisations. Les nouvelles photos et vidéos de Nguenda Event arrivent ici en direct.
            </p>
          </div>
          <LiveGallery />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export function QuotePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          accent=""
          className="inner-hero-short"
          eyebrow="DEVIS PERSONNALISÉ"
          image="/images/photo_galerie5.jpg"
          title="Parlons ensemble"
        />
        <section className="quote-section section quote-section-compact">
          <div className="quote-card" data-reveal>
            <header>
              <p className="eyebrow">DEMANDE DE DEVIS</p>
              <p>
                Décrivez votre événement : nous revenons vers vous avec une proposition claire, sans engagement.
              </p>
            </header>
            <QuoteForm />
          </div>
          <aside className="quote-after" data-reveal>
            <div className="quote-details">
              <span>Belgique &amp; pays voisins</span>
              <a href="tel:+32497733204">+32 497 73 32 04</a>
              <a href="mailto:contact@nguendaevent.com">contact@nguendaevent.com</a>
            </div>
            <ul className="quote-assurance">
              <li>Réponse personnalisée sous 24 h ouvrées.</li>
              <li>Un devis détaillé, transparent et sans engagement.</li>
              <li>Un interlocuteur unique du premier échange au jour J.</li>
            </ul>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          accent="à votre écoute."
          eyebrow="CONTACT & RENDEZ-VOUS"
          image="/images/photo_galerie3.jpg"
          title="Restons en contact,"
        />
        <section className="contact-page-section section">
          <div className="contact-cards-grid" data-reveal>
            {/* Carte 1 : Téléphone & WhatsApp */}
            <article className="contact-info-card">
              <div className="contact-card-icon-wrap" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="contact-card-eyebrow">TÉLÉPHONE &amp; WHATSAPP</span>
              <h3 className="contact-card-title">Appelez-nous ou écrivez-nous</h3>
              <p className="contact-card-desc">
                Pour toute question rapide sur nos disponibilités, nos prestations ou notre catalogue de location.
              </p>
              <div className="contact-card-actions">
                <a className="contact-card-main-link" href="tel:+32497733204">
                  +32 497 73 32 04
                </a>
                <a
                  className="contact-card-btn contact-card-btn-whatsapp"
                  href="https://wa.me/32497733204"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Discuter sur WhatsApp</span>
                  <ArrowUpRight />
                </a>
              </div>
            </article>

            {/* Carte 2 : Courriel & Devis */}
            <article className="contact-info-card">
              <div className="contact-card-icon-wrap" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <span className="contact-card-eyebrow">COURRIEL &amp; DEVIS</span>
              <h3 className="contact-card-title">Par e-mail</h3>
              <p className="contact-card-desc">
                Envoyez-nous vos inspirations, la date de votre réception et vos besoins : réponse sous 24 h ouvrées.
              </p>
              <div className="contact-card-actions">
                <a
                  className="contact-card-main-link"
                  href="mailto:contact@nguendaevent.com"
                >
                  contact@nguendaevent.com
                </a>
                <a className="contact-card-btn" href="/devis">
                  <span>Remplir le formulaire de devis</span>
                  <ArrowUpRight />
                </a>
              </div>
            </article>

            {/* Carte 3 : Zone d'intervention */}
            <article className="contact-info-card">
              <div className="contact-card-icon-wrap" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <span className="contact-card-eyebrow">ZONE D’INTERVENTION</span>
              <h3 className="contact-card-title">Belgique &amp; pays voisins</h3>
              <p className="contact-card-desc">
                Nous assurons la livraison, l’installation complète, le service en salle et la reprise sur le lieu de votre événement.
              </p>
              <div className="contact-card-actions">
                <div className="contact-card-zones">
                  <span>Bruxelles</span>
                  <span>Wallonie</span>
                  <span>Flandre</span>
                  <span>Nord de France</span>
                  <span>Luxembourg</span>
                </div>
                <a className="contact-card-btn" href="/catalogue">
                  <span>Découvrir le matériel en location</span>
                  <ArrowUpRight />
                </a>
              </div>
            </article>
          </div>

          <div className="quote-section contact-form-grid">
            <div className="quote-intro" data-reveal>
              <p className="eyebrow">ÉCRIVEZ-NOUS</p>
              <h2>
                Parlez-nous de
                <br />
                <i>votre événement.</i>
              </h2>
              <p>
                Que vous souhaitiez une décoration complète, la location de mobilier et de matériel, un service en salle ou un service traiteur, notre équipe vous accompagne pas à pas.
              </p>
              <ul className="quote-assurance">
                <li>Devis sur mesure gratuit et sans engagement.</li>
                <li>Conseils personnalisés selon votre salle et votre thème.</li>
                <li>Accompagnement réactif et soigné jusqu’au jour J.</li>
              </ul>
            </div>
            <div className="quote-card delay-1" data-reveal>
              <header>
                <p className="eyebrow">MESSAGE &amp; DEVIS</p>
                <h3>
                  Envoyez-nous
                  <br />
                  <i>votre demande.</i>
                </h3>
                <p>
                  Précisez la date souhaitée, le type d’événement et les prestations qui vous intéressent.
                </p>
              </header>
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
