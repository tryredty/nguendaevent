export type RentalProduct = {
  id: string;
  title: string;
  description: string;
  category: string;
  storage_path: string;
  public_url: string;
  images?: string[];
  details?: Record<string, string>;
  price?: number | null;
  original_price?: number | null;
  unit?: string | null;
  sort_order: number;
  is_published: boolean;
  is_featured: boolean;
  /** Nom commun qui réunit les coloris d'un même article sur une seule fiche. */
  variant_group?: string | null;
  variant_color?: string | null;
  variant_color_hex?: string | null;
  variant_size?: string | null;
  /** Autre axe au choix : usage, matière, finition… */
  variant_option?: string | null;
  created_at?: string;
};

