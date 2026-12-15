import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CatalogoBicicletas } from "@/components/CatalogoBicicletas";
import { BicicletaDetalle } from "@/components/BicicletaDetalle";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoriaIntentContent } from "@/components/CategoriaIntentContent";
import { FaqSection } from "@/components/FaqSection";
import { pageMetadata } from "@/lib/seo";
import { CATEGORY_TITLES, FAQ_GENERAL } from "@/lib/seoContent";
import { CATEGORY_TITLES_EN, FAQ_GENERAL_EN } from "@/lib/seoContent.en";
import { i18n, type Lang } from "@/lib/i18n";
import { EBG_DATA } from "@/data/ebg-data";

export function slugs() {
  return [
    ...EBG_DATA.categorias.map((categoria) => ({ slug: categoria.slug })),
    ...EBG_DATA.bikes.map((bike) => ({ slug: bike.slug })),
  ];
}

export function metadata(lang: Lang, slug: string): Metadata {
  const { t, data } = i18n(lang);

  const categoria = data.categorias.find((c) => c.slug === slug);
  if (categoria) {
    return pageMetadata({
    lang,
      title: (lang === "en" ? CATEGORY_TITLES_EN : CATEGORY_TITLES)[categoria.id] ?? `${categoria.nombre} | eBikeGuide`,
      description: t(
        `Comparamos las ${categoria.modelosCount} mejores e-bikes ${categoria.nombre.toLowerCase()} disponibles en España: ${categoria.claim.toLowerCase()}. Precios, puntuaciones y ofertas actualizadas.`,
        `We compare ${categoria.nombre.toLowerCase()} e-bikes available in Spain (${categoria.modelosCount} in our catalogue): ${categoria.claim.toLowerCase()}. Prices, scores and deals.`,
      ),
      path: `/bicicletas-electricas/${categoria.slug}/`,
    });
  }

  const bike = data.bikes.find((b) => b.slug === slug);
  if (bike) {
    return pageMetadata({
    lang,
      title: `${bike.marca} ${bike.modelo}: ${t("Opiniones, Análisis y Mejor Precio", "Review, Specs and Best Price")} | eBikeGuide`,
      description: t(
        `${bike.porQue} Puntuación ${bike.puntuacion.toFixed(1)}/10. Precio desde ${bike.precio} €.`,
        `${bike.porQue} Score ${bike.puntuacion.toFixed(1)}/10. From €${bike.precio}.`,
      ),
      path: `/bicicletas-electricas/${bike.slug}/`,
    });
  }

  return {};
}

export function BicicletaSlug({ lang, slug }: { lang: Lang; slug: string }) {
  const { data, t } = i18n(lang);
  const categoria = data.categorias.find((c) => c.slug === slug);
  if (categoria) {
    return (
      <>
        <Header />
        <main>
          <Breadcrumbs
            items={[
              { label: t("Inicio", "Home"), href: "/" },
              { label: t("Bicicletas", "Bikes"), href: "/bicicletas-electricas/" },
              { label: categoria.nombre },
            ]}
          />
          <PageHeader
            eyebrow={t("Categoría", "Category")}
            title={t(`E-bikes ${categoria.nombre.toLowerCase()}`, `${categoria.nombre} e-bikes`)}
            intro={t(
              `${categoria.claim}. ${categoria.modelosCount} modelos investigados en esta categoría, con precios orientativos.`,
              `${categoria.claim}. Models researched in this category: ${categoria.modelosCount}, with indicative prices.`,
            )}
          />
          <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
            <CatalogoBicicletas bikes={data.bikes} categorias={data.categorias} initialCategoriaId={categoria.id} />
          </div>
          <CategoriaIntentContent categoriaId={categoria.id} />
          <FaqSection items={lang === "en" ? FAQ_GENERAL_EN : FAQ_GENERAL} />
        </main>
        <Footer />
      </>
    );
  }

  const bike = data.bikes.find((b) => b.slug === slug);
  if (!bike) notFound();

  return (
    <>
      <Header />
      <main>
        <BicicletaDetalle bikeId={bike.id} />
      </main>
      <Footer />
    </>
  );
}
