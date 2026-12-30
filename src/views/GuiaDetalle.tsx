import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SinCortar } from "@/components/SinCortar";
import { Relacionados } from "@/components/Relacionados";
import { BikeDealCard } from "@/components/BikeDealCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";
import { minutosLectura } from "@/domain/lectura";
import { EBG_DATA, type BloqueGuia } from "@/data/ebg-data";

export function slugs() {
  return EBG_DATA.guias.map((guia) => ({ slug: guia.slug }));
}

export function metadata(lang: Lang, slug: string): Metadata {
  const { data } = i18n(lang);
  const guia = data.guias.find((g) => g.slug === slug);
  if (!guia) return {};

  return pageMetadata({
    lang,
    title: guia.tituloSeo,
    description: guia.resumen,
    path: `/guias/${guia.slug}/`,
  });
}

function Bloque({ bloque }: { bloque: BloqueGuia }) {
  if (typeof bloque === "string") return <p>{bloque}</p>;
  if ("h2" in bloque) return <h2 className="mt-3 text-[22px] font-bold leading-snug text-ink">{bloque.h2}</h2>;
  if ("lista" in bloque) {
    return (
      <ul className="flex list-disc flex-col gap-2 pl-5">
        {bloque.lista.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  const { cabecera, filas } = bloque.tabla;
  return (
    <div className="overflow-x-auto rounded-2xl border border-line" tabIndex={0} role="region" aria-label={cabecera.join(", ")}>
      <table className={`w-full text-left text-sm ${cabecera.length > 3 ? "min-w-[600px]" : ""}`}>
        <thead className="bg-surf">
          <tr>
            {cabecera.map((celda, i) => (
              <th key={i} scope="col" className="px-3 py-3 sm:px-4 font-bold">{celda}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {filas.map(([concepto, ...celdas]) => (
            <tr key={concepto} className="align-top">
              <th scope="row" className="px-3 py-3 sm:px-4 font-semibold">{concepto}</th>
              {celdas.map((celda, i) => (
                <td key={i} className="px-3 py-3 sm:px-4 text-mut">{celda}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GuiaDetalle({ lang, slug }: { lang: Lang; slug: string }) {
  const { data, t, l, locale } = i18n(lang);
  const guia = data.guias.find((g) => g.slug === slug);
  if (!guia) notFound();

  const productos = guia.productos
    .map((id) => data.bikes.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const actualizada = guia.fechaActualizacion ?? guia.fechaPublicacion;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guia.titulo,
    description: guia.resumen,
    datePublished: guia.fechaPublicacion,
    dateModified: actualizada,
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
          <p className="mt-3 text-sm text-mut">
            {t("Actualizado el", "Updated on")}{" "}
            <time dateTime={actualizada}>
              {new Date(actualizada).toLocaleDateString(locale, { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}
            </time>
            {" · "}
            {minutosLectura(guia.cuerpo)} {t("min de lectura", "min read")}
          </p>

          {guia.imagen ? (
            <div className="relative mt-5 h-[220px] overflow-hidden max-sm:-mx-5 sm:mt-8 sm:h-[280px] sm:w-full sm:rounded-[24px]">
              <Image src={guia.imagen} alt={guia.imagenPlaceholder} fill preload sizes="(min-width: 760px) 700px, 100vw" className="object-cover" />
            </div>
          ) : (
            <ImagePlaceholder label={guia.imagenPlaceholder} className="mt-8 h-[280px] w-full rounded-[24px]" />
          )}

          <div className="mt-6 flex flex-col gap-5 sm:mt-8 text-[17px] leading-relaxed text-ink">
            {guia.cuerpo.map((bloque, i) => (
              <Bloque key={i} bloque={bloque} />
            ))}
          </div>

          {guia.fuentes && (
            <section className="mt-10 border-t border-line pt-6">
              <h2 className="text-lg font-bold text-ink">{t("Fuentes oficiales", "Official sources")}</h2>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-[15px] text-mut">
                {guia.fuentes.map((fuente) => (
                  <li key={fuente.url}>
                    <a href={fuente.url} target="_blank" rel="noopener" className="underline hover:text-ink">
                      {fuente.titulo}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {guia.relacionados && (
            <div className="mt-10 border-t border-line pt-6 pb-9">
              <Relacionados lang={lang} ids={guia.relacionados} />
            </div>
          )}
        </article>

        {productos.length > 0 && (
          <section className="mx-auto max-w-[1280px] px-5 pb-9 sm:px-8 sm:pb-14">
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
