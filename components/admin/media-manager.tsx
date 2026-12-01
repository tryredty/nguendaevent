"use client";

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import type { MediaItem } from "@/types/media";
import { mediaTypeFromFile, removeSiteFile, uploadSiteFile } from "@/utils/site-storage";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { EditorDialog } from "@/components/admin/editor-dialog";

const categories = ["Mariage", "Anniversaire", "Baptême", "Baby shower", "EVJF", "Réception", "Bloom Bar", "Location", "Réalisations"];

type Draft = {
  title: string;
  category: string;
  alt_text: string;
  is_published: boolean;
  file: File | null;
  preview: string;
};

const emptyDraft = (): Draft => ({
  title: "",
  category: categories[0],
  alt_text: "",
  is_published: true,
  file: null,
  preview: "",
});

const draftFrom = (item: MediaItem): Draft => ({
  title: item.title,
  category: item.category,
  alt_text: item.alt_text || "",
  is_published: item.is_published,
  file: null,
  preview: item.public_url,
});

export function MediaManager({
  initialMedia,
  onMediaChange,
}: {
  initialMedia: MediaItem[];
  onMediaChange?: (media: MediaItem[]) => void;
}) {
  const [media, setMediaState] = useState(initialMedia);
  const mediaRef = useRef(media);
  const setMedia = (update: MediaItem[] | ((current: MediaItem[]) => MediaItem[])) => {
    const next = typeof update === "function" ? update(mediaRef.current) : update;
    mediaRef.current = next;
    setMediaState(next);
    onMediaChange?.(next);
  };
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Tout");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [editor, setEditor] = useState<{ mode: "create" | "edit"; item?: MediaItem; draft: Draft } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return media.filter((item) => {
      const matchesFilter = filter === "Tout" || item.category === filter || (filter === "Photos" && item.media_type === "image") || (filter === "Vidéos" && item.media_type === "video");
      const matchesQuery = !needle || item.title.toLowerCase().includes(needle) || item.category.toLowerCase().includes(needle);
      return matchesFilter && matchesQuery;
    });
  }, [filter, media, query]);

  const closeEditor = () => {
    if (editor?.draft.file && editor.draft.preview.startsWith("blob:")) URL.revokeObjectURL(editor.draft.preview);
    setEditor(null);
  };

  const chooseFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file || !editor) return;
    if (editor.draft.preview.startsWith("blob:")) URL.revokeObjectURL(editor.draft.preview);
    const preview = URL.createObjectURL(file);
    setEditor({
      ...editor,
      draft: {
        ...editor.draft,
        file,
        preview,
        title: editor.draft.title || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
      },
    });
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editor) return;
    if (editor.mode === "create" && !editor.draft.file) {
      setStatus("Choisissez d’abord une photo ou une vidéo.");
      return;
    }

    setSaving(true);
    setStatus(editor.mode === "create" ? "Import en cours…" : "Mise à jour…");
    const supabase = createClient();
    const { draft, item, mode } = editor;

    try {
      let publicUrl = item?.public_url || "";
      let storagePath = item?.storage_path || "";
      let mediaType = item?.media_type || "image";
      let previousPath: string | null = null;

      if (draft.file) {
        const uploaded = await uploadSiteFile(supabase, draft.file, mediaTypeFromFile(draft.file) === "video" ? "videos" : "images");
        publicUrl = uploaded.publicUrl;
        storagePath = uploaded.storagePath;
        mediaType = uploaded.mediaType;
        previousPath = item?.storage_path || null;
      }

      const payload = {
        title: draft.title.trim() || "Nouvelle réalisation",
        category: draft.category,
        alt_text: draft.alt_text.trim() || draft.title.trim() || null,
        is_published: draft.is_published,
        media_type: mediaType,
        storage_path: storagePath,
        public_url: publicUrl,
      };

      if (mode === "create") {
        const { data, error } = await supabase.from("media").insert({ ...payload, sort_order: 0 }).select().single();
        if (error) {
          await removeSiteFile(supabase, storagePath);
          throw error;
        }
        if (data) setMedia((current) => [data as MediaItem, ...current]);
        setStatus("Publié : votre réalisation est visible sur le site.");
      } else if (item) {
        const { data, error } = await supabase.from("media").update(payload).eq("id", item.id).select().single();
        if (error) {
          if (draft.file) await removeSiteFile(supabase, storagePath);
          throw error;
        }
        if (previousPath && previousPath !== storagePath) await removeSiteFile(supabase, previousPath);
        if (data) setMedia((current) => current.map((entry) => entry.id === item.id ? data as MediaItem : entry));
        setStatus(draft.file ? "Fichier et informations mis à jour." : "Modification enregistrée.");
      }

      closeEditor();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "L’enregistrement a échoué. Réessayez.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    const supabase = createClient();
    const { error } = await supabase.from("media").delete().eq("id", pendingDelete.id);
    if (error) {
      setStatus(error.message);
      setDeleting(false);
      return;
    }
    await removeSiteFile(supabase, pendingDelete.storage_path);
    setMedia((current) => current.filter(({ id }) => id !== pendingDelete.id));
    setStatus("Élément supprimé.");
    setPendingDelete(null);
    setDeleting(false);
  };

  return <>
    <div className="admin-toolbar">
      <div>
        <h2>Galerie média</h2>
        <p>Ajoutez, remplacez ou masquez les photos et vidéos de vos réalisations.</p>
      </div>
      <button className="button button-gold" onClick={() => setEditor({ mode: "create", draft: emptyDraft() })} type="button">Ajouter un média <span>+</span></button>
    </div>

    <div className="admin-filters">
      <input aria-label="Rechercher un média" onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un titre…" type="search" value={query} />
      <div className="admin-chip-row">
        {["Tout", "Photos", "Vidéos", ...categories].map((value) => (
          <button className={filter === value ? "admin-chip is-active" : "admin-chip"} key={value} onClick={() => setFilter(value)} type="button">{value}</button>
        ))}
      </div>
    </div>

    {status && <p aria-live="polite" className="admin-status">{status}</p>}

    {visible.length === 0 ? (
      <div className="empty-library">Aucun média pour ce filtre. Ajoutez une photo ou une vidéo pour commencer.</div>
    ) : (
      <div className="admin-media-grid">
        {visible.map((item) => (
          <article className="admin-media-card" key={item.id}>
            <div className="admin-thumb">
              {item.media_type === "video" ? <video muted src={item.public_url} /> : <img alt={item.alt_text || item.title} src={item.public_url} />}
              <span>{item.media_type === "video" ? "VIDÉO" : "PHOTO"}</span>
            </div>
            <div className="admin-card-details">
              <span className={item.is_published ? "visibility live" : "visibility"}>{item.is_published ? "● En ligne" : "○ Masqué"}</span>
              <h3>{item.title}</h3>
              <p>{item.category}</p>
              <div className="card-actions">
                <button className="small-button" onClick={() => setEditor({ mode: "edit", item, draft: draftFrom(item) })} type="button">Modifier</button>
                <button className="small-button danger" onClick={() => setPendingDelete(item)} type="button">Supprimer</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    )}

    <EditorDialog
      eyebrow={editor?.mode === "edit" ? "Modifier" : "Nouveau média"}
      onClose={closeEditor}
      open={Boolean(editor)}
      title={editor?.mode === "edit" ? "Mettre à jour cette réalisation" : "Ajouter une photo ou une vidéo"}
    >
      {editor && (
        <form className="editor-form" onSubmit={save}>
          <label className="file-drop light">
            <input accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" onChange={chooseFile} type="file" />
            {editor.draft.preview ? (
              editor.draft.file?.type.startsWith("video/") || (!editor.draft.file && editor.item?.media_type === "video")
                ? <video className="editor-preview" muted src={editor.draft.preview} />
                : <img alt="" className="editor-preview" src={editor.draft.preview} />
            ) : <span>Choisir une photo ou une vidéo</span>}
            <b>{editor.mode === "edit" ? "Remplacer le fichier" : "Parcourir"}</b>
          </label>
          <div className="form-fields">
            <label>Titre<input onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, title: event.target.value } })} placeholder="Ex. Décoration mariage de Sarah" value={editor.draft.title} /></label>
            <label>Catégorie<select onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, category: event.target.value } })} value={editor.draft.category}>{categories.map((value) => <option key={value}>{value}</option>)}</select></label>
          </div>
          <label>Texte alternatif<input onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, alt_text: event.target.value } })} placeholder="Description de l’image" value={editor.draft.alt_text} /></label>
          <label className="publish-toggle"><input checked={editor.draft.is_published} onChange={(event) => setEditor({ ...editor, draft: { ...editor.draft, is_published: event.target.checked } })} type="checkbox" />Visible sur le site</label>
          <div className="admin-modal-actions">
            <button className="small-button" onClick={closeEditor} type="button">Annuler</button>
            <button className="button button-ink" disabled={saving} type="submit">{saving ? "Enregistrement…" : editor.mode === "edit" ? "Enregistrer" : "Publier sur le site"}</button>
          </div>
        </form>
      )}
    </EditorDialog>

    <ConfirmDialog
      busy={deleting}
      message={`« ${pendingDelete?.title} » sera retiré définitivement de la galerie. Cette action est irréversible.`}
      onCancel={() => { if (!deleting) setPendingDelete(null); }}
      onConfirm={confirmDelete}
      open={Boolean(pendingDelete)}
      title="Supprimer ce média ?"
    />
  </>;
}
