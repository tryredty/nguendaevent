import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "@/components/icons";
import { LoginForm } from "@/components/admin/login-form";
import { createClient, isSupabaseConfigured } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Connexion Administration | Nguenda Event",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  if (isSupabaseConfigured) {
    try {
      const supabase = await createClient();
      const { data } = await supabase.auth.getUser();
      const user = data?.user;
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
        if (profile?.role === "admin") redirect("/admin");
      }
    } catch (err) {
      if ((err as Error)?.message?.includes("NEXT_REDIRECT")) throw err;
    }
  }

  const resolvedParams = searchParams ? await searchParams : undefined;
  const message = resolvedParams?.message;

  return (
    <main className="login-page">
      <Link className="login-back" href="/">
        <ArrowLeft /> Retour au site
      </Link>
      <section className="login-card">
        <p className="eyebrow">NGUENDA EVENT</p>
        <h1>Bienvenue dans<br className="desktop-break" /> <i>votre espace.</i></h1>
        <p>Connectez-vous pour gérer les photos, les produits en location et les demandes de devis, sans aucune intervention technique.</p>
        <LoginForm unauthorized={message === "unauthorized"} />
      </section>
    </main>
  );
}
