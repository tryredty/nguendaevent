"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <SiteHeader />
      <main
        style={{
          minHeight: "65vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "120px 20px 80px",
        }}
      >
        <p
          style={{
            color: "#c18a35",
            fontSize: "13px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: "16px",
          }}
        >
          Une erreur est survenue
        </p>
        <h1
          style={{
            fontFamily: "var(--font-heading, serif)",
            fontSize: "clamp(28px, 4.5vw, 48px)",
            marginBottom: "18px",
          }}
        >
          Oups, une difficulté technique est survenue
        </h1>
        <p
          style={{
            color: "var(--muted, #666)",
            maxWidth: "480px",
            lineHeight: 1.8,
            marginBottom: "32px",
          }}
        >
          Nous nous excusons pour ce contretemps. Vous pouvez réessayer ou revenir à l&apos;accueil du site.
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
          <button type="button" onClick={() => reset()} className="button button-gold">
            Réessayer
          </button>
          <Link href="/" className="button button-forest">
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

