import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RentalCategoryPage } from "@/components/inner-pages";
import { CATEGORY_SECTIONS, LEGACY_CATEGORY_REDIRECTS } from "@/data/catalog-products";
import { RENTAL_MENU_CATEGORIES } from "@/data/prestations";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const allSlugs = [
    ...CATEGORY_SECTIONS.map((sec) => sec.id),
    ...Object.keys(LEGACY_CATEGORY_REDIRECTS),
  ];
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const targetSlug = LEGACY_CATEGORY_REDIRECTS[slug] || slug;
  const categoryConfig = CATEGORY_SECTIONS.find((sec) => sec.id === targetSlug);
  const showcase = RENTAL_MENU_CATEGORIES.find((cat) => cat.id === targetSlug);
  if (!categoryConfig) {
    return {
      title: "Location de matériel | Nguenda Event",
    };
  }
  return {
    title: `${showcase?.title || categoryConfig.title} — Location & Tarifs | Nguenda Event`,
    description: categoryConfig.subtitle,
  };
}

export default async function CatalogueCategoryRoute({ params }: Props) {
  const { slug } = await params;
  const targetSlug = LEGACY_CATEGORY_REDIRECTS[slug] || slug;
  const categoryConfig = CATEGORY_SECTIONS.find((sec) => sec.id === targetSlug);
  if (!categoryConfig) {
    notFound();
  }
  const showcase = RENTAL_MENU_CATEGORIES.find((cat) => cat.id === targetSlug);
  return <RentalCategoryPage categoryConfig={categoryConfig} showcase={showcase} />;
}
