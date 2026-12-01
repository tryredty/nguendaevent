import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Conditions de location | Nguenda Event",
  description: "Conditions de location du matériel Nguenda Event.",
};

export default function ConditionsLocation() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <h1>Conditions de location</h1>
        <p>
          La location est confirmée après validation de votre demande. Les tarifs affichés au catalogue correspondent à l’unité indiquée sur chaque article (pièce, table, nappe, jour ou location). Lorsqu’aucune durée n’est précisée, elle est confirmée dans le devis.
        </p>
        <h2>Disponibilité</h2>
        <p>
          Le stock est vérifié pour votre date. Une quantité choisie sur le site n’est pas une réservation ferme tant que nous ne l’avons pas confirmée.
        </p>
        <h2>Livraison et entretien</h2>
        <p>
          La livraison et la reprise se font sur le lieu de réception, en Belgique et dans les zones limitrophes. Le nettoyage du matériel à la restitution est inclus, comme indiqué sur le catalogue.
        </p>
        <h2>Devis</h2>
        <p>
          Le devis précise les articles, les quantités, le lieu et les conditions propres à votre événement. Les arrhes, la caution ou l’assurance, si elles s’appliquent, y sont indiquées : elles ne sont pas fixées sur cette page.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
