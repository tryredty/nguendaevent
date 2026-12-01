import type { Metadata } from "next";
import { QuotePage } from "@/components/inner-pages";

export const metadata: Metadata = {
  title: "Demander un Devis Gratuit | Nguenda Event",
  description:
    "Confiez-nous votre projet : mariage, fiançailles, anniversaire ou réception d'entreprise. Devis détaillé et personnalisé sous 24h ouvrées.",
  openGraph: {
    title: "Demander un Devis Gratuit | Nguenda Event",
    description:
      "Confiez-nous votre projet : scénographie, décoration, location de mobilier ou traiteur. Devis personnalisé sous 24h ouvrées.",
  },
};

export default function Devis() {
  return <QuotePage />;
}
