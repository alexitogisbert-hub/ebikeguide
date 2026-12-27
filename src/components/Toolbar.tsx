"use client";

import { useI18n } from "@/lib/use-i18n";
const STEPS = [
  { n: "1", title: ["Cuéntanos qué buscas", "Tell us what you need"], subtitle: ["Presupuesto, uso y terreno", "Budget, use and terrain"] },
  { n: "2", title: ["Filtra por criterios", "Filter by criteria"], subtitle: ["Autonomía, motor, peso, batería", "Range, motor, weight, battery"] },
  { n: "3", title: ["Compara modelos", "Compare models"], subtitle: ["Hasta 4 bicis lado a lado", "Up to 4 bikes side by side"] },
  { n: "4", title: ["Revisa la puntuación", "Check the score"], subtitle: ["Metodología abierta y pública", "Open, public methodology"] },
  { n: "5", title: ["Calcula tu autonomía", "Work out your range"], subtitle: ["Según tu peso y tu ruta", "Based on your weight and route"] },
  { n: "6", title: ["Compra con confianza", "Buy with confidence"], subtitle: ["Enlaces claros hacia la tienda", "Clear links to the shop"] },
];

export function Toolbar() {
  const { t } = useI18n();
  return (
    <section aria-label={t("Cómo funciona", "How it works")} className="mx-auto max-w-[1280px] px-5 sm:px-8 [--rail-w:168px]">
      <div className="rail grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] divide-line sm:divide-x sm:rounded-3xl sm:border sm:border-line">
        {STEPS.map((step) => (
          <div key={step.n} className="max-sm:rounded-2xl max-sm:bg-surf max-sm:p-4 sm:p-6">
            <span className="flex size-7 items-center justify-center rounded-full bg-acc-s text-[13px] sm:size-9 sm:text-sm font-bold text-acc-d">
              {step.n}
            </span>
            <p className="mt-3 text-sm font-semibold text-ink">{t(step.title[0], step.title[1])}</p>
            <p className="mt-1 text-sm text-mut">{t(step.subtitle[0], step.subtitle[1])}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
