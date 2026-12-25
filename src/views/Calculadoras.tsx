import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Calculadoras para bicicletas eléctricas", "E-bike calculators"),
    description: t("Herramientas para estimar la autonomía real de una bicicleta eléctrica según tu peso, terreno y nivel de asistencia.", "Tools to estimate the real range of an e-bike based on your weight, terrain and assistance level."),
    path: "/calculadoras/",
  });
}

export function Calculadoras({ lang }: { lang: Lang }) {
  const { t, l } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader eyebrow={t("Calculadoras", "Calculators")} title={t("Calculadoras para bicicletas eléctricas", "E-bike calculators")} intro={t("Herramientas rápidas para decidir con datos.", "Quick tools to help you decide with data.")} />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <Link
            href={l("/calculadoras/autonomia/")}
            className="block max-w-sm rounded-2xl border border-line p-6 transition-shadow hover:shadow-lg"
          >
            <h2 className="font-bold text-ink">{t("Calculadora de autonomía", "Range calculator")}</h2>
            <p className="mt-2 text-sm text-mut">
              {t("Estima cuántos km puedes hacer según la batería, tu peso, el terreno y el nivel de asistencia.", "Estimate how many km you can ride based on the battery, your weight, the terrain and the assistance level.")}
            </p>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
