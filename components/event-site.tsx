"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/icons";
import { LiveGallery } from "@/components/live-gallery";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  HOME_RENTAL_CATEGORIES,
  MAIN_ACTIVITIES,
} from "@/data/prestations";

const heroPhotos = [
  "/images/photo3.jpg",
  "/images/photo_galerie3.jpg",
  "/images/photo_galerie5.jpg",
];

export function EventSite() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % heroPhotos.length),
      6200
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <SiteHeader />
      <main>
        {/* 1. BANNIÈRE D'ACCUEIL */}
        <section className="hero hero-compact" id="accueil">
          <div aria-hidden="true" className="hero-photos">
            {heroPhotos.map((photo, index) => (
              <img
                alt=""
                className={slide === index ? "is-current" : ""}
                decoding="async"
                key={photo}
                loading={index === 0 ? "eager" : "lazy"}
                src={photo}
              />
            ))}
          </div>
          <div className="hero-shade" />
          <div className="hero-inner">
            <p className="eyebrow light">
              DÉCORATION · LOCATION · SERVICE EN SALLE · TRAITEUR
            </p>
            <h1>
              Chaque moment mérite
              <br />
              <i>sa propre magie.</i>
            </h1>
            <p className="hero-description">
              Décoration sur mesure, location de matériel, service en salle et traiteur pour sublimer vos réceptions privées et professionnelles.
            </p>
            <div className="hero-actions hero-actions-dual">
              <a className="button button-gold" href="/devis">
                Organiser mon événement <ArrowUpRight />
              </a>
              <a className="button button-hero-outline" href="/catalogue">
                Louer du matériel <ArrowRight />
              </a>
            </div>
          </div>
          <div aria-label="Photos de présentation" className="hero-control">
            {heroPhotos.map((photo, index) => (
              <button
                aria-label={`Photo ${index + 1}`}
                className={slide === index ? "selected" : ""}
                key={photo}
                onClick={() => setSlide(index)}
                type="button"
              />
            ))}
          </div>
          <a className="scroll-mark" href="#prestations">
            Découvrir <ArrowDown />
          </a>
        </section>

        {/* 2. NOS PRESTATIONS (4 ACTIVITÉS PRINCIPALES CLIQUABLES) */}
        <section className="home-services section home-section-compact" id="prestations">
          <div className="section-heading centered" data-reveal>
            <p className="eyebrow gold-text">NOS PRESTATIONS</p>
            <h2>
              Nos savoir-faire pour
              <br />
              <i>votre événement.</i>
            </h2>
          </div>

          <div className="home-four-activities-grid" data-reveal>
            {MAIN_ACTIVITIES.map((activity) => (
              <a
                className="home-activity-card"
                href={activity.href}
                key={activity.id}
              >
                <div className="home-activity-media">
                  <img
                    alt={activity.title}
                    decoding="async"
                    loading="eager"
                    src={activity.image}
                  />
                  <span className="home-activity-num">{activity.number}</span>
                </div>
                <div className="home-activity-body">
                  <h3>{activity.title}</h3>
                  <p>{activity.shortDesc}</p>
                  <span className="home-activity-cta">
                    Découvrir <ArrowRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 3. LOCATION DE MATÉRIEL (CATÉGORIES PRINCIPALES COMPACTES) */}
        <section className="rentals section home-section-compact" id="location">
          <div className="section-heading centered" data-reveal>
            <p className="eyebrow">LOCATION DE MATÉRIEL</p>
            <h2>
              Louez votre matériel
              <br />
              <i>à la carte.</i>
            </h2>
            <p>
              Sélectionnez une catégorie pour consulter nos modèles et tarifs.
            </p>
          </div>

          <div className="home-rental-mini-grid" data-reveal>
            {HOME_RENTAL_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={cat.href}
                className="home-rental-mini-card"
              >
                <div className="home-rental-mini-thumb">
                  <img src={cat.image} alt={cat.title} decoding="async" />
                </div>
                <div className="home-rental-mini-info">
                  <h3>{cat.title}</h3>
                  <span>Voir les articles</span>
                </div>
                <span className="home-rental-mini-arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
            ))}
          </div>

          <div className="home-section-cta-center" data-reveal>
            <a className="button button-forest" href="/catalogue">
              Voir notre catalogue <ArrowUpRight />
            </a>
          </div>
        </section>

        {/* 4. LE BLOOM BAR (EXCLUSIVEMENT CONSACRÉ AUX FLEURS) */}
        <section className="gourmet section home-gourmet compact-gourmet home-section-compact" id="bloom-bar">
          <div className="gourmet-image bloom-photo" data-reveal>
            <img
              alt="Le Bloom Bar — Bar à fleurs Nguenda Event"
              decoding="async"
              loading="eager"
              src="/images/bloom_bar.jpg"
            />
            <span className="gourmet-badge">ANIMATION FLORALE SIGNATURE</span>
          </div>
          <div className="gourmet-copy delay-1" data-reveal>
            <p className="eyebrow">LE BLOOM BAR</p>
            <h2>
              L’élégance d’un bar
              <br />
              <i>dédié aux fleurs.</i>
            </h2>
            <p>
              Bar à fleurs fraîches : vos invités composent leur bouquet souvenir.
            </p>
            <div className="gourmet-items">
              <span>Bar à fleurs fraîches</span>
              <span>Bouquets sur mesure</span>
              <span>Animation florale</span>
              <span>Cadeau invité fleuri</span>
            </div>
            <a className="button button-forest" href="/prestations#bloom-bar">
              Découvrir le Bloom Bar <ArrowUpRight />
            </a>
          </div>
        </section>

        {/* 5. NOS RÉALISATIONS (4 BELLES PHOTOS SANS RÉPÉTITION) */}
        <section className="home-gallery section home-section-compact" id="realisations">
          <div className="section-heading centered" data-reveal>
            <p className="eyebrow">NOS RÉALISATIONS</p>
            <h2>
              Un aperçu de nos
              <br />
              <i>mises en scène.</i>
            </h2>
          </div>
          <LiveGallery
            gridClassName="home-gallery-grid home-gallery-four"
            limit={4}
            showFilters={false}
          />
          <div className="home-section-cta-center" data-reveal>
            <a className="button button-gold" href="/galerie">
              Voir toutes nos réalisations <ArrowUpRight />
            </a>
          </div>
        </section>

        {/* 6. DEMANDE DE DEVIS & COORDONNÉES */}
        <section className="contact-cta">
          <div className="contact-cta-photo">
            <img
              alt="Une célébration Nguenda Event"
              decoding="async"
              src="/images/photo_galerie5.jpg"
            />
          </div>
          <div className="contact-cta-copy" data-reveal>
            <p className="eyebrow gold-text">VOTRE PROCHAIN ÉVÉNEMENT</p>
            <h2>
              Donnons vie
              <br />
              <i>à vos envies.</i>
            </h2>
            <p>
              Mariage, fête privée ou événement professionnel : contactez-nous pour recevoir votre proposition personnalisée.
            </p>
            <div className="contact-actions">
              <a className="button button-gold" href="/devis">
                Demander un devis <ArrowUpRight />
              </a>
              <a className="phone-link" href="tel:+32497733204">
                +32 497 73 32 04
              </a>
            </div>
            <div className="contact-cta-coords">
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

export default EventSite;
