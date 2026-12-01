"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, CartIcon, ChevronDown, CloseIcon } from "@/components/icons";
import { useCart } from "@/components/cart-context";
import { PRESTATION_MENU_ITEMS, RENTAL_MENU_CATEGORIES } from "@/data/prestations";

const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<"prestations" | "location" | null>(null);
  const [mobileDrawer, setMobileDrawer] = useState<"prestations" | "location" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const headerRef = useRef<HTMLElement>(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDesktopDropdown(null);
    setMobileDrawer(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDesktopDropdown(null);
        setMobileDrawer(null);
        setOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDesktopDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!open && !mobileDrawer) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open, mobileDrawer]);

  const handleMouseEnter = (menu: "prestations" | "location") => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setDesktopDropdown(menu);
  };

  const handleMouseLeave = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    dropdownTimerRef.current = setTimeout(() => {
      setDesktopDropdown(null);
    }, 180);
  };

  const toggleDesktopDropdown = (menu: "prestations" | "location") => {
    setDesktopDropdown((cur) => (cur === menu ? null : menu));
  };

  const closeAll = () => {
    setDesktopDropdown(null);
    setMobileDrawer(null);
    setOpen(false);
  };

  // Groupes de catégories pour le méga-menu desktop (2 colonnes équilibrées englobant les 13 familles)
  const mid = Math.ceil(RENTAL_MENU_CATEGORIES.length / 2);
  const col1 = RENTAL_MENU_CATEGORIES.slice(0, mid);
  const col2 = RENTAL_MENU_CATEGORIES.slice(mid);

  return (
    <>
      <header
        ref={headerRef}
        className={`${scrolled ? "site-header is-scrolled" : "site-header"}${open ? " nav-is-open" : ""}`}
      >
        <a
          aria-label="Nguenda Event — retour à l’accueil"
          className="brand"
          href="/"
          onClick={closeAll}
        >
          <img alt="Nguenda Event" decoding="async" src="/images/logo2.jpg" />
          <span>
            <strong>Nguenda</strong>
            <em>Event</em>
          </span>
        </a>

        {/* Navigation Desktop & Mobile */}
        <nav
          aria-label="Navigation principale"
          className={open ? "nav-open" : ""}
          id="site-nav"
        >
          {/* En-tête mobile interne pour fermer le menu principal */}
          <div className="mobile-nav-top-bar">
            <span className="mobile-nav-brand">Menu Nguenda Event</span>
            <button
              type="button"
              className="mobile-nav-close-btn"
              onClick={closeAll}
              aria-label="Fermer le menu"
            >
              <CloseIcon />
            </button>
          </div>

          <a
            aria-current={isCurrent(pathname, "/") ? "page" : undefined}
            className={isCurrent(pathname, "/") ? "nav-active" : ""}
            href="/"
            onClick={closeAll}
          >
            Accueil
          </a>

          {/* Rubrique : Prestations */}
          <div
            className={`desktop-dropdown-wrapper ${desktopDropdown === "prestations" ? "is-open" : ""}`}
            onMouseEnter={() => handleMouseEnter("prestations")}
            onMouseLeave={handleMouseLeave}
          >
            {/* Déclencheur Desktop */}
            <button
              type="button"
              aria-expanded={desktopDropdown === "prestations"}
              aria-haspopup="true"
              className={`nav-dropdown-trigger desktop-only-trigger ${
                isCurrent(pathname, "/prestations") ? "nav-active" : ""
              }`}
              onClick={() => toggleDesktopDropdown("prestations")}
            >
              <span>Prestations</span>
              <ChevronDown className="nav-dropdown-caret" />
            </button>

            {/* Déclencheur Mobile : ouvre le tiroir immersif fidèle à la photo */}
            <button
              type="button"
              className="mobile-drawer-trigger mobile-only-trigger"
              onClick={() => setMobileDrawer("prestations")}
            >
              <span>Prestations</span>
              <span className="mobile-drawer-trigger-arrow">›</span>
            </button>

            {/* Menu Déroulant DESKTOP : Carte luxe blanche sans ascenseur */}
            <div
              className={`desktop-dropdown-panel desktop-prestations-panel ${
                desktopDropdown === "prestations" ? "is-visible" : ""
              }`}
              role="menu"
              aria-label="Sous-rubriques Prestations"
            >
              <div className="desktop-dropdown-header">
                <a
                  href="/prestations"
                  className="desktop-dropdown-root-link"
                  onClick={closeAll}
                >
                  <span>Toutes nos prestations</span>
                  <ArrowUpRight />
                </a>
              </div>
              <div className="desktop-dropdown-items-list">
                {PRESTATION_MENU_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`desktop-dropdown-item ${
                      pathname === item.href ? "is-current" : ""
                    }`}
                    onClick={closeAll}
                    role="menuitem"
                  >
                    <span className="desktop-item-num">{item.number}</span>
                    <span className="desktop-item-title">{item.title}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Rubrique : Location de matériel */}
          <div
            className={`desktop-dropdown-wrapper ${desktopDropdown === "location" ? "is-open" : ""}`}
            onMouseEnter={() => handleMouseEnter("location")}
            onMouseLeave={handleMouseLeave}
          >
            {/* Déclencheur Desktop */}
            <button
              type="button"
              aria-expanded={desktopDropdown === "location"}
              aria-haspopup="true"
              className={`nav-dropdown-trigger desktop-only-trigger ${
                isCurrent(pathname, "/catalogue") ? "nav-active" : ""
              }`}
              onClick={() => toggleDesktopDropdown("location")}
            >
              <span>Location de matériel</span>
              <ChevronDown className="nav-dropdown-caret" />
            </button>

            {/* Déclencheur Mobile : ouvre le tiroir immersif fidèle à la photo */}
            <button
              type="button"
              className="mobile-drawer-trigger mobile-only-trigger"
              onClick={() => setMobileDrawer("location")}
            >
              <span>Location de matériel</span>
              <span className="mobile-drawer-trigger-arrow">›</span>
            </button>

            {/* Menu Déroulant DESKTOP : Méga-menu 2 colonnes raffiné sans scroll */}
            <div
              className={`desktop-dropdown-panel desktop-location-mega ${
                desktopDropdown === "location" ? "is-visible" : ""
              }`}
              role="menu"
              aria-label="Sous-rubriques Location de matériel"
            >
              <div className="desktop-dropdown-header">
                <a
                  href="/catalogue"
                  className="desktop-dropdown-root-link"
                  onClick={closeAll}
                >
                  <span>Tout le catalogue</span>
                  <ArrowUpRight />
                </a>
              </div>
              <div className="desktop-mega-grid">
                <div className="desktop-mega-col">
                  <span className="desktop-mega-col-title">Mobilier & Art de la table</span>
                  {col1.map((cat) => (
                    <a
                      key={cat.id}
                      href={cat.href}
                      className={`desktop-dropdown-item ${pathname === cat.href ? "is-current" : ""}`}
                      onClick={closeAll}
                      role="menuitem"
                    >
                      <span className="desktop-item-bullet" />
                      <span className="desktop-item-title">{cat.menuLabel}</span>
                    </a>
                  ))}
                </div>

                <div className="desktop-mega-col">
                  <span className="desktop-mega-col-title">Décors & Accessoires</span>
                  {col2.map((cat) => (
                    <a
                      key={cat.id}
                      href={cat.href}
                      className={`desktop-dropdown-item ${pathname === cat.href ? "is-current" : ""}`}
                      onClick={closeAll}
                      role="menuitem"
                    >
                      <span className="desktop-item-bullet" />
                      <span className="desktop-item-title">{cat.menuLabel}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <a
            aria-current={isCurrent(pathname, "/galerie") ? "page" : undefined}
            className={isCurrent(pathname, "/galerie") ? "nav-active" : ""}
            href="/galerie"
            onClick={closeAll}
          >
            Nos réalisations
          </a>

          <a
            aria-current={isCurrent(pathname, "/contact") ? "page" : undefined}
            className={isCurrent(pathname, "/contact") ? "nav-active" : ""}
            href="/contact"
            onClick={closeAll}
          >
            Contact
          </a>

          <a
            aria-current={pathname === "/devis" ? "page" : undefined}
            className={pathname === "/devis" ? "nav-contact nav-active" : "nav-contact"}
            href="/devis"
            onClick={closeAll}
          >
            Demander un devis <ArrowUpRight />
          </a>
        </nav>

        {/* Actions d'en-tête : UNIQUEMENT UN SEUL BOUTON PANIER + Hamburger mobile */}
        <div className="header-actions">
          <button
            type="button"
            className="nav-cart-btn"
            onClick={openCart}
            aria-label={`Ouvrir mon panier (${itemCount} article${itemCount > 1 ? "s" : ""})`}
          >
            <span className="nav-cart-icon">
              <CartIcon width={16} height={16} />
            </span>
            <span className="nav-cart-label">Panier</span>
            {itemCount > 0 && <span className="nav-cart-count">{itemCount}</span>}
          </button>

          <button
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="menu-toggle"
            onClick={() => {
              setOpen(!open);
              if (open) {
                setMobileDrawer(null);
              }
            }}
            type="button"
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      {/* =========================================================================
          TIROIRS IMMERSIFS MOBILES (EXACTEMENT COMME LA PHOTO JOINTE mdecor.group)
          ========================================================================= */}

      {/* 1. Tiroir Mobile : Location de matériel */}
      <div
        className={`mobile-photo-drawer ${mobileDrawer === "location" ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Locations / Matériel"
      >
        {/* Bandeau blanc en haut : croix X à gauche + titre "Locations / Matériel" en dessous */}
        <div className="mobile-photo-drawer-header">
          <button
            type="button"
            className="mobile-photo-drawer-close"
            onClick={() => setMobileDrawer(null)}
            aria-label="Fermer le sous-menu"
          >
            <CloseIcon />
          </button>
          <div className="mobile-photo-drawer-title">
            Locations / Matériel
          </div>
        </div>

        {/* Corps du menu : Photo de réception chaleureuse en arrière-plan + calque sombre glassmorphism */}
        <div className="mobile-photo-drawer-body">
          <div className="mobile-photo-drawer-bg" aria-hidden="true">
            <img src="/images/photo3.jpg" alt="" />
            <div className="mobile-photo-drawer-overlay" />
          </div>

          <div className="mobile-photo-drawer-links">
            <a
              href="/catalogue"
              className={`mobile-photo-drawer-link is-all ${pathname === "/catalogue" ? "is-current" : ""}`}
              onClick={closeAll}
            >
              <span>Tout le catalogue</span>
              <span className="mobile-drawer-chevron">→</span>
            </a>

            {RENTAL_MENU_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={cat.href}
                className={`mobile-photo-drawer-link ${pathname === cat.href ? "is-current" : ""}`}
                onClick={closeAll}
              >
                <span>{cat.menuLabel}</span>
                <span className="mobile-drawer-chevron">›</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Tiroir Mobile : Nos Prestations */}
      <div
        className={`mobile-photo-drawer ${mobileDrawer === "prestations" ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Nos Prestations"
      >
        <div className="mobile-photo-drawer-header">
          <button
            type="button"
            className="mobile-photo-drawer-close"
            onClick={() => setMobileDrawer(null)}
            aria-label="Fermer le sous-menu"
          >
            <CloseIcon />
          </button>
          <div className="mobile-photo-drawer-title">
            Nos Prestations
          </div>
        </div>

        <div className="mobile-photo-drawer-body">
          <div className="mobile-photo-drawer-bg" aria-hidden="true">
            <img src="/images/photo_galerie4.jpg" alt="" />
            <div className="mobile-photo-drawer-overlay" />
          </div>

          <div className="mobile-photo-drawer-links">
            <a
              href="/prestations"
              className={`mobile-photo-drawer-link is-all ${pathname === "/prestations" ? "is-current" : ""}`}
              onClick={closeAll}
            >
              <span>Toutes nos prestations</span>
              <span className="mobile-drawer-chevron">→</span>
            </a>

            {PRESTATION_MENU_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`mobile-photo-drawer-link ${
                  pathname === item.href ? "is-current" : ""
                }`}
                onClick={closeAll}
              >
                <span>{item.title}</span>
                <span className="mobile-drawer-chevron">›</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer>
      <div className="footer-brand">
        <img alt="Nguenda Event" decoding="async" loading="lazy" src="/images/logo2.jpg" />
        <p>L’excellence à chaque moment.</p>
        <div className="footer-social" aria-label="Réseaux sociaux">
          <a href="https://www.facebook.com/nguendaevent" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" /></svg>
          </a>
          <a href="https://www.instagram.com/nguendaevent" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" /></svg>
          </a>
          <a href="https://www.tiktok.com/@nguendaevent" target="_blank" rel="noreferrer" aria-label="TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h2.2a4.8 4.8 0 0 0 3.3 3.2v2.3A7 7 0 0 1 16 7.2v6.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.4a3.2 3.2 0 1 0 2.3 3.1V3z" /></svg>
          </a>
          <a href="https://wa.me/32497733204" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm5 12.6c-.2.6-1.2 1.1-1.7 1.1-.4 0-.9.2-3.1-.8-2.6-1.1-4.2-3.8-4.3-4-.1-.2-1-1.3-1-2.5s.6-1.8.9-2 .6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.6.8 2 .8 2.1s.1.3 0 .5-.2.4-.4.6-.3.4-.2.6.6 1.1 1.4 1.8c1 .8 1.7 1.1 2 .1.2-.3.5-.3.8-.2s1.6.8 1.9.9.4.2.5.3.1.6-.1 1.2z" /></svg>
          </a>
        </div>
      </div>
      <div>
        <h4>Explorer</h4>
        <a href="/">Accueil</a>
        <a href="/prestations">Prestations</a>
        <a href="/catalogue">Location de matériel</a>
        <a href="/galerie">Nos réalisations</a>
        <a href="/contact">Contact</a>
      </div>
      <div>
        <h4>Nous joindre</h4>
        <a href="tel:+32497733204">+32 497 73 32 04</a>
        <a href="mailto:contact@nguendaevent.com">contact@nguendaevent.com</a>
        <a href="https://wa.me/32497733204" rel="noreferrer" target="_blank">WhatsApp</a>
        <a href="/devis">Demander un devis</a>
      </div>
      <div className="footer-last">
        <a href="/mentions-legales">Mentions légales</a>
        <a href="/conditions-de-location">Conditions de location</a>
        <span>Belgique & pays voisins</span>
        <small>© {new Date().getFullYear()} Nguenda Event</small>
      </div>
      <button
        aria-label="Revenir en haut de la page"
        className={showTop ? "back-to-top is-visible" : "back-to-top"}
        onClick={() => window.scrollTo({ top: 0 })}
        type="button"
      >
        <ArrowUp />
      </button>
    </footer>
  );
}
