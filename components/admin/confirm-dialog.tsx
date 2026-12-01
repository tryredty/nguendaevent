"use client";

import { useEffect } from "react";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Supprimer",
  cancelLabel = "Annuler",
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) onCancel();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [busy, onCancel, open]);

  if (!open) return null;

  return (
    <div className="admin-modal-backdrop" onClick={() => { if (!busy) onCancel(); }}>
      <div aria-labelledby="confirm-title" aria-modal="true" className="admin-modal confirm-modal" onClick={(event) => event.stopPropagation()} role="dialog">
        <p className="eyebrow">Confirmation</p>
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>
        <div className="admin-modal-actions">
          <button className="small-button" disabled={busy} onClick={onCancel} type="button">{cancelLabel}</button>
          <button className="small-button danger-fill" disabled={busy} onClick={onConfirm} type="button">{busy ? "Suppression…" : confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
