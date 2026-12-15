"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

/**
 * Panel deslizante desde abajo para móvil. Usa <dialog> nativo: el navegador se encarga
 * de atrapar el foco, cerrar con Escape (o el gesto atrás en Android) y bloquear el fondo.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="hoja fixed inset-x-0 bottom-0 top-auto m-0 mx-auto max-h-[88dvh] w-full max-w-[640px] flex-col overflow-hidden rounded-t-[28px] bg-white p-0 text-ink open:flex"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 px-5 pb-2 pt-4">
        <p className="text-lg font-extrabold tracking-[-0.02em]">{title}</p>
        <button
          type="button"
          aria-label={t("Cerrar", "Close")}
          onClick={onClose}
          className="-mr-2 flex size-11 items-center justify-center rounded-full bg-surf text-ink"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>
      <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 ${footer ? "pb-5" : "pb-[calc(20px+var(--safe-b))]"}`}>
        {children}
      </div>
      {footer && (
        <div className="shrink-0 border-t border-line px-5 pb-[calc(12px+var(--safe-b))] pt-3">{footer}</div>
      )}
    </dialog>
  );
}
