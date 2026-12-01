"use client";

import { ReactNode, useEffect } from "react";

export function EditorDialog({
  open,
  eyebrow,
  title,
  onClose,
  children,
}: {
  open: boolean;
  eyebrow: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div aria-modal="true" className="admin-modal editor-modal" onClick={(event) => event.stopPropagation()} role="dialog">
        <header className="editor-modal-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
          </div>
          <button aria-label="Fermer la boîte de dialogue" className="modal-close-btn" onClick={onClose} type="button">✕ Fermer</button>
        </header>
        {children}
      </div>
    </div>
  );
}
