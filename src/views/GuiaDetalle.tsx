import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SinCortar } from "@/components/SinCortar";
import { BikeDealCard } from "@/components/BikeDealCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";
import { EBG_DATA } from "@/data/ebg-data";

export function slugs() {
  return EBG_DATA.guias.map((guia) => ({ slug: guia.slug }));
}

export function metadata(lang: Lang, slug: string): Metadata {
  const { data } = i18n(lang);
  const guia = data.guias.find((g) => g.slug === slug);
  if (!guia) return {};

  return pageMetadata({
    lang,
    title: `${guia.titulo} | eBikeGuide`,
    description: guia.resumen,
    path: `/guias/${guia.slug}/`,
  });
}

export function GuiaDetalle({ lang, slug }: { lang: Lang; slug: string }) {
  const { data, t, l } = i18n(lang);
  const guia = data.guias.find((g) => g.slug === slug);
  if (!guia) notFound();

  const productos = guia.productos
    .map((id) => data.bikes.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guia.titulo,
    description: guia.resumen,
    datePublished: guia.fechaPublicacion,
    dateModified: guia.fechaPublicacion,
    author: { "@type": "Organization", name: data.meta.nombre },
    publisher: { "@type": "Organization", name: data.meta.nombre },
    articleSection: guia.categoria,
    inLanguage: lang,
    mainEntityOfPage: `${data.meta.dominio}${l(`/guias/${guia.slug}/`)}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { label: t("Inicio", "Home"), href: "/" },
            { label: t("Guías", "Guides"), href: "/guias/" },
            { label: guia.titulo },
          ]}
        />
        <article className="mx-auto max-w-[760px] px-5 pt-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-acc-d">{guia.categoria}</p>
          <h1 className="mt-1.5 text-[clamp(28px,4vw,40px)] font-extrabold tracking-[-0.02em] text-ink max-sm:leading-tight">
            <SinCortar>{guia.titulo}</SinCortar>
          </h1>
          <p className="mt-3 text-sm text-mut">{guia.minutosLectura} {t("min de lectura", "min read")}</p>

          {guia.imagen ? (
            <div className="relative mt-5 h-[220px] overflow-hidden max-sm:-mx-5 sm:mt-8 sm:h-[280px] sm:w-full sm:rounded-[24px]">
              <Image src={guia.imagen} alt={guia.imagenPlaceholder} fill preload sizes="(min-width: 760px) 700px, 100vw" className="object-cover" />
            </div>
          ) : (
            <ImagePlaceholder label={guia.imagenPlaceholder} className="mt-8 h-[280px] w-full rounded-[24px]" />
          )}

          <div className="mt-6 flex flex-col gap-5 sm:mt-8 text-[17px] leading-relaxed text-ink">
            {guia.cuerpo.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
          </div>
        </article>

        {productos.length > 0 && (
          <section className="mx-auto max-w-[1280px] px-5 py-9 sm:px-8 sm:py-14">
            <h2 className="text-xl font-bold text-ink">{t("Bicis mencionadas en esta guía", "Bikes mentioned in this guide")}</h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {productos.map((bike) => (
                <BikeDealCard key={bike.id} bike={bike} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
