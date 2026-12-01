import type { SupabaseClient } from "@supabase/supabase-js";
import type { MediaType } from "@/types/media";

const bucket = "site-media";

export const isStoredUpload = (path: string) => Boolean(path) && !path.startsWith("seed/") && !path.startsWith("/");

export function mediaTypeFromFile(file: File): MediaType {
  return file.type.startsWith("video/") ? "video" : "image";
}

export async function uploadSiteFile(supabase: SupabaseClient, file: File, folder: string) {
  const mediaType = mediaTypeFromFile(file);
  const extension = file.name.split(".").pop()?.toLowerCase() || (mediaType === "video" ? "mp4" : "jpg");
  const storagePath = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(bucket).upload(storagePath, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath);
  return { storagePath, publicUrl: data.publicUrl, mediaType };
}

export async function removeSiteFile(supabase: SupabaseClient, path: string | null | undefined) {
  if (!path || !isStoredUpload(path)) return;
  await supabase.storage.from(bucket).remove([path]);
}
