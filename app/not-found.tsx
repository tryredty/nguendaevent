import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";

export default function NotFound() {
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
          Page introuvable
        </p>
        <h1
          style={{
            fontFamily: "var(--font-heading, serif)",
            fontSize: "clamp(32px, 5vw, 56px)",
            marginBottom: "18px",
          }}
        >
          404 — Page non trouvée
        </h1>
        <p
          style={{
            color: "var(--muted, #666)",
            maxWidth: "480px",
            lineHeight: 1.8,
            marginBottom: "32px",
          }}
        >
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Link href="/" className="button button-gold">
          Retour à l&apos;accueil
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}

