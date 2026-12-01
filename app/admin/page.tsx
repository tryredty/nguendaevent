import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import type { MediaItem } from "@/types/media";
import type { RentalProduct } from "@/types/product";
import type { QuoteRequest } from "@/types/quote";
import { fallbackCatalogProducts } from "@/data/catalog-products";
import { createClient, isSupabaseConfigured } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Espace Administration | Nguenda Event",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }>;
}) {
  if (!isSupabaseConfigured) {
    redirect("/admin/login?message=not-configured");
  }

  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();
  const user = authData?.user;
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") redirect("/admin/login?message=unauthorized");

  const { data } = await supabase.from("media").select("*").order("created_at", { ascending: false });
  const { data: products, error: productsError } = await supabase.from("rental_products").select("*").order("sort_order", { ascending: true });
  const { data: quotes } = await supabase.from("quote_requests").select("*").order("created_at", { ascending: false });

  // Enrichissement systématique des produits avec leurs galeries photos complètes (331 photos)
  const dbProducts = (products || []) as RentalProduct[];
  const enrichedProducts: RentalProduct[] = (dbProducts.length >= 50 ? dbProducts : fallbackCatalogProducts).map((p) => {
    const match = fallbackCatalogProducts.find(
      (fp) => fp.title.toLowerCase().trim() === p.title.toLowerCase().trim()
    );
    return {
      ...p,
      images:
        p.images && p.images.length > 0
          ? p.images
          : match?.images && match.images.length > 0
          ? match.images
          : [p.public_url],
    };
  });

  const resolvedParams = searchParams ? await searchParams : undefined;
  const tabParam = resolvedParams?.tab;
  const initialTab = (tabParam === "products" || tabParam === "location")
    ? "products"
    : (tabParam === "quotes" || tabParam === "devis")
    ? "quotes"
    : "media";

  return <AdminDashboard
    initialMedia={(data || []) as MediaItem[]}
    initialProducts={enrichedProducts}
    initialQuotes={(quotes || []) as QuoteRequest[]}
    initialTab={initialTab}
    tableError={Boolean(productsError && dbProducts.length === 0)}
  />;
}
