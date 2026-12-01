"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import type { MediaItem } from "@/types/media";
import type { RentalProduct } from "@/types/product";
import type { QuoteRequest } from "@/types/quote";
import { ArrowUpRight } from "@/components/icons";
import { MediaManager } from "@/components/admin/media-manager";
import { ProductManager } from "@/components/admin/product-manager";
import { QuoteLeads } from "@/components/admin/quote-leads";

type Tab = "media" | "products" | "quotes";

export function AdminDashboard({
  initialMedia,
  initialProducts,
  initialQuotes,
  initialTab = "media",
  tableError = false,
}: {
  initialMedia: MediaItem[];
  initialProducts: RentalProduct[];
  initialQuotes: QuoteRequest[];
  initialTab?: Tab;
  tableError?: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [media, setMedia] = useState(initialMedia);
  const [products, setProducts] = useState(initialProducts);
  const [quotes, setQuotes] = useState(initialQuotes);
  const newQuotes = quotes.filter(({ status }) => status === "nouveau").length;

  const handleTabChange = (nextTab: Tab) => {
    setTab(nextTab);
    if (typeof window !== "undefined") {
      const param = nextTab === "products" ? "location" : nextTab === "quotes" ? "devis" : "galerie";
      window.history.replaceState(null, "", `?tab=${param}`);
    }
  };

  const signOut = async () => {
    await createClient().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  };

  return <div className="admin-shell">
    <header className="admin-header">
      <a className="admin-brand" href="/">Nguenda <i>Event</i></a>
      <div className="admin-header-actions">
        <a className="admin-header-link" href="/" rel="noopener noreferrer" target="_blank" title="Voir le site public">
          <span className="admin-header-link-text">Voir le site</span> <ArrowUpRight />
        </a>
        <button className="admin-signout-btn" onClick={signOut} title="Se déconnecter de l'administration" type="button">
          Se déconnecter
        </button>
      </div>
    </header>
    <main className="admin-main">
      <div className="admin-title">
        <div>
          <p className="eyebrow">ESPACE PROPRIÉTAIRE</p>
          <h1>Gérez votre<br className="desktop-break" /> <i>site en un regard.</i></h1>
        </div>
        <p>Ajoutez des réalisations, tenez à jour le catalogue de location et suivez les demandes de devis, sans aucune compétence technique.</p>
      </div>
      <div className="admin-stats">
        <div><strong>{media.length}</strong><span>médias</span></div>
        <div><strong>{tableError ? "—" : products.length}</strong><span>produits</span></div>
        <div><strong>{newQuotes}</strong><span>nouveaux devis</span></div>
      </div>
      <div className="admin-tabs" role="tablist">
        <button aria-selected={tab === "media"} className={tab === "media" ? "admin-tab is-active" : "admin-tab"} onClick={() => handleTabChange("media")} role="tab" type="button">
          <span>Galerie</span>
        </button>
        <button aria-selected={tab === "products"} className={tab === "products" ? "admin-tab is-active" : "admin-tab"} onClick={() => handleTabChange("products")} role="tab" type="button">
          <span>Location</span> {tableError && <span title="Table non initialisée">⚠️</span>}
        </button>
        <button aria-selected={tab === "quotes"} className={tab === "quotes" ? "admin-tab is-active" : "admin-tab"} onClick={() => handleTabChange("quotes")} role="tab" type="button">
          <span>Devis</span>{newQuotes > 0 && <span className="tab-count">{newQuotes}</span>}
        </button>
      </div>
      {tab === "media" && <MediaManager initialMedia={media} onMediaChange={setMedia} />}
      {tab === "products" && <ProductManager initialProducts={products} onProductsChange={setProducts} tableError={tableError} />}
      {tab === "quotes" && <QuoteLeads initialQuotes={quotes} onQuotesChange={setQuotes} />}
    </main>
  </div>;
}
