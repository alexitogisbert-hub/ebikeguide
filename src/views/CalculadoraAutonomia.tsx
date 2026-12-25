import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { AutonomiaConMapa } from "@/components/AutonomiaConMapa";
import { FACTOR_ASISTENCIA, FACTOR_TERRENO, BASE_WH_POR_KM } from "@/domain/autonomy";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Calculadora de autonomía de bicicletas eléctricas", "E-bike range calculator"),
    description: t("Estima cuántos km puedes hacer con tu e-bike según la batería, tu peso, el terreno y el nivel de asistencia.", "Estimate how many km you can ride on your e-bike based on the battery, your weight, the terrain and the assistance level."),
    path: "/calculadoras/autonomia/",
  });
}

const ASISTENCIA_LABELS: Record<keyof typeof FACTOR_ASISTENCIA, [es: string, en: string]> = {
  eco: ["Eco", "Eco"],
  medio: ["Medio", "Medium"],
  alto: ["Alto", "High"],
  turbo: ["Turbo", "Turbo"],
};

const TERRENO_LABELS: Record<keyof typeof FACTOR_TERRENO, [es: string, en: string]> = {
  llano: ["Llano", "Flat"],
  mixto: ["Mixto", "Mixed"],
  montanoso: ["Montañoso", "Hilly"],
};

export function CalculadoraAutonomia({ lang }: { lang: Lang }) {
  const { t, num } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Calculadora", "Calculator")}
          title={t("Calcula la autonomía real de una bicicleta eléctrica", "Calculate the real range of an e-bike")}
          intro={t("La cifra de autonomía de una ficha técnica rara vez coincide con la real. Ajusta batería, peso, terreno y asistencia para ver un rango más realista.", "The range on a spec sheet rarely matches the real one. Set the battery, weight, terrain and assistance to see a more realistic figure.")}
        />

        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8">
          <AutonomiaConMapa />
        </div>

        <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-bold text-ink">{t("Cómo funciona el cálculo", "How the calculation works")}</h2>
            <p className="mt-2 text-sm text-mut">
              {t(
                `Partimos de un consumo base de ${num(BASE_WH_POR_KM)} Wh/km y lo ajustamos multiplicándolo por tres factores: nivel de asistencia, terreno y peso total (ciclista + carga). La autonomía estimada es la batería (Wh) dividida entre ese consumo ajustado.`,
                `We start from a base consumption of ${num(BASE_WH_POR_KM)} Wh/km and multiply it by three factors: assistance level, terrain and total weight (rider + load). The estimated range is the battery (Wh) divided by that adjusted consumption.`,
              )}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-ink">{t("Factor por nivel de asistencia", "Factor by assistance level")}</h3>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm text-mut">
                  {Object.entries(FACTOR_ASISTENCIA).map(([id, factor]) => (
                    <li key={id} className="flex justify-between">
                      <span>{t(...ASISTENCIA_LABELS[id as keyof typeof FACTOR_ASISTENCIA])}</span>
                      <span className="font-medium text-ink">×{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink">{t("Factor por terreno", "Factor by terrain")}</h3>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm text-mut">
                  {Object.entries(FACTOR_TERRENO).map(([id, factor]) => (
                    <li key={id} className="flex justify-between">
                      <span>{t(...TERRENO_LABELS[id as keyof typeof FACTOR_TERRENO])}</span>
                      <span className="font-medium text-ink">×{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 text-xs text-mut">
              {t("El peso ajusta el consumo de forma proporcional a la desviación respecto a 75 kg de referencia (±0,3 % de consumo por cada kg de diferencia, con un suelo del 60 % del consumo base). Es un modelo simplificado, no una medición real por bici.", "Weight adjusts consumption in proportion to the difference from a 75 kg reference (±0.3% of consumption for each kg of difference, with a minimum of 60% of the base consumption). It is a simplified model, not a real measurement for each bike.")}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
