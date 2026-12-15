import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CatalogoBicicletas } from "@/components/CatalogoBicicletas";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Bicicletas eléctricas — catálogo completo | eBikeGuide", "Electric bikes: full catalogue | eBikeGuide"),
    description: t("Compara e-bikes reales por categoría, precio, autonomía y puntuación calculada a partir de sus especificaciones.", "Compare real e-bikes by category, price, range and a score calculated from their specifications."),
    path: "/bicicletas-electricas/",
  });
}

export function Bicicletas({ lang, categoria }: { lang: Lang; categoria?: string }) {
  const { data, t } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Catálogo", "Catalogue")}
          title={t("Todas las bicicletas eléctricas", "All electric bikes")}
          intro={t("Filtra por categoría y precio máximo, y ordena por lo que más te importe: puntuación, autonomía, peso o relación calidad-precio.", "Filter by category and maximum price, and sort by what matters most to you: score, range, weight or value for money.")}
        />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <CatalogoBicicletas bikes={data.bikes} categorias={data.categorias} initialCategoriaId={categoria ?? null} />
        </div>
      </main>
      <Footer />
    </>
  );
}
