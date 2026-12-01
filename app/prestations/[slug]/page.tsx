import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrestationDetailPage } from "@/components/inner-pages";
import {
  LEGACY_PRESTATION_SLUGS,
  PRESTATIONS_LIST,
  getPrestationBySlug,
} from "@/data/prestations";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const allSlugs = [
    ...PRESTATIONS_LIST.map((item) => item.slug),
    ...Object.keys(LEGACY_PRESTATION_SLUGS),
  ];
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const prestation = getPrestationBySlug(slug);
  if (!prestation) {
    return {
      title: "Prestation | Nguenda Event",
    };
  }
  return {
    title: `${prestation.title} — Réalisations, services & devis | Nguenda Event`,
    description: prestation.summary,
  };
}

export default async function PrestationCategoryRoute({ params }: Props) {
  const { slug } = await params;
  const prestation = getPrestationBySlug(slug);
  if (!prestation) {
    notFound();
  }
  return <PrestationDetailPage prestation={prestation} />;
}
