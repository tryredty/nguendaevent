import type { Metadata } from "next";
import { GalleryPage } from "@/components/inner-pages";

export const metadata: Metadata = {
  title: "Galerie Réalisations & Inspirations | Nguenda Event",
  description:
    "Découvrez nos plus belles réalisations en images : mariages d'exception, tables d'honneur florales, réceptions privées et scénographies sur-mesure.",
  openGraph: {
    title: "Galerie Réalisations & Inspirations | Nguenda Event",
    description:
      "Mariages d'exception, tables d'honneur florales, réceptions privées et scénographies sur-mesure.",
    images: [{ url: "/images/photo_galerie.jpg", width: 1200, height: 800, alt: "Galerie Nguenda Event" }],
  },
};

export default function Galerie() {
  return <GalleryPage />;
}
