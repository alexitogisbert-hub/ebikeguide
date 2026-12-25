"use client";

import Link from "next/link";
import { FaqItemRow } from "./FaqItemRow";
import type { FaqItem } from "@/lib/seoContent";
import { useI18n } from "@/lib/use-i18n";

export function FaqSection({ items, title }: { items: FaqItem[]; title?: string }) {
  const { t, l } = useI18n();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: { "@type": "Answer", text: item.respuesta },
    })),
  };

  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <h2 className="text-xl font-bold text-ink">{title ?? t("Preguntas frecuentes", "Frequently asked questions")}</h2>
      <div className="mt-5 flex flex-col divide-y divide-line rounded-2xl border border-line">
        {items.map((item) => (
          <FaqItemRow key={item.pregunta} pregunta={item.pregunta}>
            <p className="text-[15px] text-mut max-sm:leading-relaxed sm:mt-1.5 sm:text-sm">{item.respuesta}</p>
            {item.guiaHref && (
              <Link href={l(item.guiaHref)} className="mt-2 inline-block text-sm font-semibold text-acc-d hover:text-ink">
                {t("Leer la guía completa →", "Read the full guide →")}
              </Link>
            )}
            {item.fuente && (
              <p className="mt-2 text-sm text-mut">
                {t("Fuente oficial:", "Official source:")}{" "}
                <a href={item.fuente.url} target="_blank" rel="noopener" className="underline hover:text-ink">
                  {item.fuente.titulo}
                </a>
              </p>
            )}
          </FaqItemRow>
        ))}
      </div>
    </section>
  );
}
