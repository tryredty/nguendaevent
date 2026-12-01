export type MediaType = "image" | "video";

export type MediaItem = {
  id: string;
  title: string;
  category: string;
  media_type: MediaType;
  storage_path: string;
  public_url: string;
  alt_text: string | null;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
};
