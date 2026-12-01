"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import { createClient } from "@/utils/supabase/client";

export function LoginForm({ unauthorized = false }: { unauthorized?: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(
    unauthorized ? "Ce compte n’a pas accès à l’espace propriétaire." : "",
  );
  const [loading, setLoading] = useState(false);

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email: adminEmail, password });
      if (error) throw error;
      router.replace("/admin");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Connexion impossible. Réessayez.");
      setLoading(false);
    }
  };

  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@nguendaevent.be";

  return <form className="login-form" onSubmit={signIn}>
    <div className="admin-login-email"><span>Compte administrateur</span><strong>{adminEmail}</strong></div>
    <label>Mot de passe<input autoComplete="current-password" onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></label>
    {message && <p className="form-error" role="alert">{message}</p>}
    <button className="button button-ink full-width" disabled={loading} type="submit">{loading ? "Connexion…" : "Accéder à l’espace"} <ArrowUpRight /></button>
  </form>;
}
