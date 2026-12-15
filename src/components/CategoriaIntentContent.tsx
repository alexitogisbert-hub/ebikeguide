"use client";

import { CATEGORY_INTENT_CONTENT } from "@/lib/seoContent";
import { CATEGORY_INTENT_CONTENT_EN } from "@/lib/seoContent.en";
import { useI18n } from "@/lib/use-i18n";

/** Bloques de contenido con encabezados de intención de búsqueda, solo para categorías con datos que los respalden. */
export function CategoriaIntentContent({ categoriaId }: { categoriaId: string }) {
  const { lang } = useI18n();
  const bloques = (lang === "en" ? CATEGORY_INTENT_CONTENT_EN : CATEGORY_INTENT_CONTENT)[categoriaId];
  if (!bloques || bloques.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
      <div className="flex flex-col gap-8">
        {bloques.map((bloque) => (
          <div key={bloque.heading}>
            <h2 className="text-lg font-bold text-ink">{bloque.heading}</h2>
            <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-mut">{bloque.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
