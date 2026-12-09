"use client";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  className = "",
  closeOnOverlay = true,
  widthClass = "max-w-md",
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const smWidthClass = widthClass ? `sm:${widthClass}` : "sm:max-w-md";

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]"
        onClick={() => closeOnOverlay && onClose()}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-full ${smWidthClass} mx-auto bg-paper rounded-xl shadow-2xl ring-1 ring-line ${className}`}
      >
        {title && (
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-line">
            <h3 className="font-display text-2xl font-semibold">{title}</h3>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink"
            >
              ✕
            </button>
          </div>
        )}

        {/* content area — constrained height and scrollable on small screens */}
        <div className="px-4 sm:px-6 py-4 overflow-auto max-h-[85vh] sm:max-h-[75vh]">
          {children}
        </div>

        {footer && <div className="px-4 sm:px-6 py-3 border-t border-line">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
