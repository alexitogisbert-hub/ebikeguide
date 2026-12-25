import type { Metadata } from "next";
import Link from "next/link";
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
      title: (lang === "en" ? CATEGORY_TITLES_EN : CATEGORY_TITLES)[categoria.id] ?? categoria.nombreCompleto,
      description: t(
        `Catálogo de ${categoria.nombreCompleto.toLowerCase()}: precio, autonomía, peso y puntuación de ${categoria.modelosCount === 1 ? "1 modelo" : `${categoria.modelosCount} modelos`}. Filtra por presupuesto y ordena por lo que más te importe.`,
        `Catalogue of ${categoria.nombreCompleto.toLowerCase()} available in Spain: price, range, weight and score of ${categoria.modelosCount === 1 ? "1 model" : `${categoria.modelosCount} models`}. Filter by budget and sort by what matters most to you.`,
      ),
      path: `/bicicletas-electricas/${categoria.slug}/`,
    });
  }

  const bike = data.bikes.find((b) => b.slug === slug);
  if (bike) {
    return pageMetadata({
    lang,
      title: `${bike.marca} ${bike.modelo}: ${t("análisis y ficha técnica", "analysis and specs")}`,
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
  const { data, t, l } = i18n(lang);
  const categoria = data.categorias.find((c) => c.slug === slug);
  if (categoria) {
    const seleccion = data.mejores.find((m) => m.categoriaId === categoria.id);
    return (
      <>
        <Header />
        <main>
          <Breadcrumbs
            items={[
              { label: t("Inicio", "Home"), href: "/" },
              { label: t("Bicicletas eléctricas", "Electric bikes"), href: "/bicicletas-electricas/" },
              { label: categoria.nombre },
            ]}
          />
          <PageHeader
            eyebrow={t("Catálogo", "Catalogue")}
            title={categoria.nombreCompleto}
            intro={t(
              `${categoria.claim}. ${categoria.modelosCount === 1 ? "1 modelo" : `${categoria.modelosCount} modelos`} en catálogo, con ficha técnica y precio orientativo. Filtra por presupuesto y ordena por precio, autonomía o peso.`,
              `${categoria.claim}. ${categoria.modelosCount === 1 ? "1 model" : `${categoria.modelosCount} models`} in the catalogue, with specs and indicative prices. Filter by budget and sort by price, range or weight.`,
            )}
          >
            {seleccion && (
              <Link
                href={l(`/mejores-bicicletas-electricas/${seleccion.slug}/`)}
                className="mt-4 inline-block text-sm font-semibold text-acc-d hover:text-ink"
              >
                {t("¿Buscas recomendación? ", "Looking for a recommendation? ")}
                {seleccion.titulo} →
              </Link>
            )}
          </PageHeader>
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
