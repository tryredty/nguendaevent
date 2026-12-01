import type { Metadata } from "next";
import { ServicesPage } from "@/components/inner-pages";

export const metadata: Metadata = {
  title: "Nos Prestations & Scénographie | Nguenda Event",
  description:
    "Scénographie sur-mesure, art de la table, mobilier d'exception, Bloom Bar traiteur et coordination du jour J pour mariages et réceptions en Belgique.",
  openGraph: {
    title: "Nos Prestations & Scénographie | Nguenda Event",
    description:
      "Scénographie sur-mesure, art de la table, mobilier d'exception, Bloom Bar traiteur et coordination du jour J.",
    images: [{ url: "/images/services_wedding.jpg", width: 1200, height: 800, alt: "Prestations Nguenda Event" }],
  },
};

export default function Prestations() {
  return <ServicesPage />;
}
