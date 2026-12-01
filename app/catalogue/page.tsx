import type { Metadata } from "next";
import { CataloguePage } from "@/components/inner-pages";

export const metadata: Metadata = {
  title: "Location Mobilier & Décoration | Nguenda Event",
  description:
    "Louez du mobilier événementiel haut de gamme et des pièces d'exception : chaises, tables de réception, arches florales, art de la table et accessoires raffinés en Belgique.",
  openGraph: {
    title: "Location Mobilier & Décoration | Nguenda Event",
    description:
      "Mobilier haut de gamme et pièces d'exception en location pour vos réceptions privées et professionnelles.",
    images: [{ url: "/images/location_chaise.jpg", width: 1200, height: 800, alt: "Location Nguenda Event" }],
  },
};

export default function Catalogue() {
  return <CataloguePage />;
}
