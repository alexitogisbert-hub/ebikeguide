"use client";

import { usePathname } from "next/navigation";
import { LANG_STORAGE_KEY, localHref, neutralPath } from "@/lib/i18n";
import { useI18n } from "@/lib/use-i18n";
import { GlobeIcon } from "./icons";

/** Lleva a esta misma página en el otro idioma y recuerda la elección. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang } = useI18n();
  const pathname = usePathname();
  const otro = lang === "en" ? "es" : "en";
  const destino = localHref(otro, neutralPath(pathname));

  return (
    <a
      href={destino}
      hrefLang={otro}
      lang={otro}
      aria-label={otro === "es" ? "Ver en español" : "View in English"}
      onClick={(e) => {
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, otro);
        } catch {
          // Sin localStorage se cambia igual; solo no se recuerda.
        }
        // Conserva los filtros de la dirección (p. ej. las bicis del comparador).
        if (window.location.search && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          window.location.assign(destino + window.location.search);
        }
      }}
      className={`inline-flex items-center gap-1.5 text-sm font-semibold text-ink ${className}`}
    >
      <GlobeIcon className="size-[18px]" />
      {otro.toUpperCase()}
    </a>
  );
}
