import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ComparadorClient } from "@/components/ComparadorClient";
import { ComparadorFallback } from "@/components/ComparadorFallback";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Comparador de bicicletas eléctricas", "Compare e-bikes"),
    description: t("Compara hasta 4 bicicletas eléctricas lado a lado: precio, batería, autonomía, motor, peso y puntuación.", "Compare up to 4 electric bikes side by side: price, battery, range, motor, weight and score."),
    path: "/comparador/",
  });
}

export function Comparador({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Comparador", "Compare")}
          title={t("Compara bicicletas eléctricas lado a lado", "Compare e-bikes side by side")}
          intro={t("Elige hasta 4 modelos de nuestro catálogo y compara sus especificaciones de un vistazo.", "Choose up to 4 models from our catalogue and compare their specifications at a glance.")}
        />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <Suspense fallback={<ComparadorFallback />}>
            <ComparadorClient />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
