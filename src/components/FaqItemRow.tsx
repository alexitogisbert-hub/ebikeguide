"use client";

import { useId, useState, type ReactNode } from "react";
import { PlusIcon } from "./icons";

/**
 * Una pregunta frecuente. En móvil la respuesta se despliega al tocar; desde 640px se ve
 * siempre. La respuesta está en el HTML en ambos casos, así que Google la sigue leyendo.
 */
export function FaqItemRow({ pregunta, children }: { pregunta: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="px-4 sm:p-5">
      <h3 className="font-semibold text-ink">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left sm:hidden"
        >
          {pregunta}
          <PlusIcon className={`size-5 shrink-0 text-acc-d transition-transform duration-200 ${open ? "rotate-45" : ""}`} />
        </button>
        <span className="hidden sm:inline">{pregunta}</span>
      </h3>
      <div id={id} className={`${open ? "pb-4" : "max-sm:hidden"} sm:pb-0`}>
        {children}
      </div>
    </div>
  );
}
