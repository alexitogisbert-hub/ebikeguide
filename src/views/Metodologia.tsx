import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { validatePesosPuntuacion } from "@/domain/scoring";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Metodología | eBikeGuide", "Methodology | eBikeGuide"),
    description: t("Cómo calculamos la puntuación de cada e-bike: los criterios, sus pesos y de dónde sale la evidencia.", "How we calculate each e-bike's score: the criteria, their weights and where the evidence comes from."),
    path: "/metodologia/",
  });
}

const CATEGORIA_LABELS: Record<string, { emoji: string; nombre: string; en: string }> = {
  urbana: { emoji: "🚲", nombre: "Urbanas", en: "City" },
  plegable: { emoji: "🗜️", nombre: "Plegables", en: "Folding" },
  montana: { emoji: "⛰️", nombre: "Montaña", en: "Mountain" },
  trekking: { emoji: "🗺️", nombre: "Trekking", en: "Trekking" },
  cargo: { emoji: "📦", nombre: "Cargo", en: "Cargo" },
};

export function Metodologia({ lang }: { lang: Lang }) {
  const { data, t, label } = i18n(lang);
  const { pesosPorTipo } = data.meta;

  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Metodología", "Methodology")}
          title={t("Cómo puntuamos cada e-bike", "How we score each e-bike")}
          intro={t("Los pesos varían según la categoría de la bici — lo que importa en una plegable no es lo mismo que en una de montaña.", "The weights depend on the bike's category: what matters on a folding bike is not the same as on a mountain bike.")}
        />

        <section className="mx-auto max-w-[1280px] px-5 pb-9 sm:px-8 sm:pb-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(pesosPorTipo).map(([tipo, pesos]) => {
              const cat = CATEGORIA_LABELS[tipo];
              const { sumaTotal } = validatePesosPuntuacion(pesos);
              return (
                <div key={tipo} className="overflow-hidden rounded-2xl border border-line">
                  <div className="bg-surf px-5 py-3">
                    <h2 className="text-sm font-bold text-ink">
                      {cat?.emoji} {cat ? t(cat.nombre, cat.en) : tipo}
                    </h2>
                  </div>
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="text-xs font-semibold uppercase tracking-wide text-mut">
                      <tr>
                        <th className="px-5 py-2">{t("Criterio", "Criterion")}</th>
                        <th className="px-5 py-2 text-right">{t("Peso", "Weight")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {pesos.map((peso) => (
                        <tr key={peso.id}>
                          <td className="px-5 py-3 font-medium text-ink">{label(peso.label)}</td>
                          <td className="px-5 py-3 text-right">
                            <span className="inline-flex items-center rounded-full bg-acc-s px-2.5 py-1 text-xs font-bold text-acc-d">
                              {peso.peso}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-line px-5 py-2 text-xs text-mut">
                    {t("Suma", "Total")}: {sumaTotal}%
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-mut">
            {t("Cada bici tiene una nota de 6 a 10 en cada criterio, asignada por tramos fijos a partir de la especificación real (no un percentil entre bicis del catálogo). La puntuación final es la media ponderada con los pesos de su categoría.", "Each bike gets a mark from 6 to 10 for each criterion, assigned in fixed bands from its real specification (not a percentile among the bikes in the catalogue). The final score is the average weighted by its category.")}
          </p>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pb-9 sm:px-8 sm:pb-12">
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-bold text-ink">{t("De dónde sale la evidencia", "Where the evidence comes from")}</h2>
            <p className="mt-2 text-sm text-mut">
              {data.meta.pruebasPropias
                ? t("Las notas se basan en pruebas propias sobre cada bici.", "Scores are based on our own tests of each bike.")
                : t("Las notas se calculan automáticamente a partir de especificaciones publicadas por cada fabricante, no en pruebas propias todavía — evidencia declarada por defecto: ", "Scores are calculated automatically from the specifications published by each manufacturer, not from our own tests yet. Default evidence: ")}
              <span className="font-semibold text-ink">{t(data.meta.evidenciaPorDefecto, "published specifications")}</span>.
            </p>
            <p className="mt-3 text-sm text-mut">
              {t("Cuando el fabricante no publica el dato que necesita un criterio (por ejemplo, el par motor en Nm), esa bici muestra «N/D» en ese criterio y su puntuación final se calcula solo con los criterios disponibles, renormalizando los pesos.", "When the manufacturer does not publish the figure a criterion needs (for example, torque in Nm), the bike shows “N/A” for that criterion and its final score is calculated only from the available criteria, with the weights rescaled.")}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <h2 className="text-lg font-bold text-ink">{t("Por qué puedes fiarte", "Why you can trust us")}</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {data.trustItems.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-acc-s text-[10px] font-bold text-acc-d">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
