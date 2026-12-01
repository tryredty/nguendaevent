import type { Metadata } from "next";
import { ContactPage } from "@/components/inner-pages";

export const metadata: Metadata = {
  title: "Contact — Nous joindre & demander un devis | Nguenda Event",
  description:
    "Contactez Nguenda Event pour votre mariage, anniversaire, baptême, événement professionnel, location de matériel, service en salle ou traiteur en Belgique et pays voisins.",
};

export default function ContactRoute() {
  return <ContactPage />;
}

