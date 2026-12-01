import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Mentions légales | Nguenda Event",
  description: "Informations légales du site Nguenda Event.",
};

export default function MentionsLegales() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <h1>Mentions légales</h1>
        <p>
          Le site présente les prestations de décoration, de location de matériel, de service en salle et de traiteur de Nguenda Event, en Belgique et dans les pays voisins.
        </p>
        <h2>Contact</h2>
        <p>
          E-mail : <a href="mailto:contact@nguendaevent.com">contact@nguendaevent.com</a>
          <br />
          Téléphone : <a href="tel:+32497733204">+32 497 73 32 04</a>
        </p>
        <h2>Contenu</h2>
        <p>
          Les photos, textes et tarifs affichés décrivent l’offre disponible au moment de la consultation. Un devis confirme les disponibilités, les quantités et le montant pour votre date.
        </p>
        <p>
          Le numéro d’entreprise n’est pas publié sur ce site. Il peut vous être communiqué sur demande.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
