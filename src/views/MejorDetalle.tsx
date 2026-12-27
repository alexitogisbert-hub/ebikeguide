import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SinCortar } from "@/components/SinCortar";
import { BikeImage } from "@/components/BikeImage";
import { Relacionados } from "@/components/Relacionados";
import { FaqItemRow } from "@/components/FaqItemRow";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateLink } from "@/components/AffiliateLink";
import { ofertaCtaLabel } from "@/lib/affiliate";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";
import { EBG_DATA } from "@/data/ebg-data";

export function slugs() {
  return EBG_DATA.mejores.map((mejor) => ({ slug: mejor.slug }));
}

export function metadata(lang: Lang, slug: string): Metadata {
  const { data } = i18n(lang);
  const mejor = data.mejores.find((m) => m.slug === slug);
  if (!mejor) return {};

  return pageMetadata({
    lang,
    title: mejor.tituloSeo,
    description: mejor.resumen,
    path: `/mejores-bicicletas-electricas/${mejor.slug}/`,
  });
}

export function MejorDetalle({ lang, slug }: { lang: Lang; slug: string }) {
  const { data, t, l, precio0 } = i18n(lang);
  const mejor = data.mejores.find((m) => m.slug === slug);
  if (!mejor) notFound();

  const ganadores = mejor.ganadores
    .map((g) => ({ ...g, bike: data.bikes.find((b) => b.id === g.bikeId) }))
    .filter((g): g is typeof g & { bike: NonNullable<typeof g.bike> } => Boolean(g.bike));

  const categoria = data.categorias.find((c) => c.id === mejor.categoriaId);

  const comparadorHref = l(`/comparador/?ids=${ganadores.map((g) => g.bike.id).join(",")}`);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mejor.faq.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.respuesta,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main>
        <Breadcrumbs
          items={[
            { label: t("Inicio", "Home"), href: "/" },
            { label: t("Mejores bicicletas eléctricas", "Best electric bikes"), href: "/mejores-bicicletas-electricas/" },
            { label: mejor.titulo },
          ]}
        />
        <div className="mx-auto max-w-[1280px] px-5 pt-6 sm:px-8">
          <h1 className="text-[clamp(30px,4vw,44px)] font-extrabold max-sm:leading-[1.12] sm:mt-4 tracking-[-0.02em] text-ink">
            <SinCortar>{mejor.titulo}</SinCortar>
          </h1>
          <p className="mt-3 max-w-[70ch] text-[15px] max-sm:leading-relaxed sm:text-lg text-mut">{mejor.intro}</p>
          {categoria && (
            <Link
              href={l(`/bicicletas-electricas/${categoria.slug}/`)}
              className="mt-4 inline-block text-sm font-semibold text-acc-d hover:text-ink"
            >
              {t(
                `Ver el catálogo de ${categoria.nombreCompleto.toLowerCase()} con precios y filtros →`,
                `See the ${categoria.nombreCompleto.toLowerCase()} catalogue with prices and filters →`,
              )}
            </Link>
          )}
        </div>

        <ImagePlaceholder
          label={mejor.imagenPlaceholder}
          className="mx-auto mt-8 h-[240px] max-sm:hidden max-w-[1280px] w-[calc(100%-40px)] rounded-[24px] sm:w-[calc(100%-64px)]"
        />

        <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
          <h2 className="text-xl font-bold text-ink">{t("Cómo hemos elegido", "How we chose")}</h2>
          <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
            {mejor.criterios.map((criterio) => (
              <div key={criterio.titulo} className="rounded-2xl border border-line p-5">
                <h3 className="text-sm font-bold text-ink">{criterio.titulo}</h3>
                <p className="mt-1.5 text-sm text-mut">{criterio.descripcion}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pb-9 sm:px-8 sm:pb-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <h2 className="text-xl font-bold text-ink">{t("Ganadoras", "Our picks")}</h2>
            <Link
              href={comparadorHref}
              className="inline-flex items-center justify-center rounded-full bg-acc px-5 py-3.5 text-sm sm:py-2.5 font-bold text-dark transition-opacity hover:opacity-90"
            >
              {t(`Comparar estas ${ganadores.length} en el comparador →`, `Compare these ${ganadores.length} →`)}
            </Link>
          </div>
          <div className="mt-5 flex flex-col gap-4">
            {ganadores.map(({ bike, motivo }) => {
              const oferta = bike.ofertas[0];
              const merchantName = oferta
                ? (data.merchants.find((m) => m.id === oferta.merchantId)?.nombre ?? oferta.merchantId)
                : "";
              const discountPct = bike.precioAnterior
                ? Math.round((1 - bike.precio / bike.precioAnterior) * 100)
                : null;
              return (
                <div
                  key={bike.id}
                  className="flex flex-col gap-4 rounded-2xl border border-line p-4 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:p-5"
                >
                  <Link href={l(`/bicicletas-electricas/${bike.slug}/`)} className="shrink-0">
                    <BikeImage bike={bike} sizes="(min-width: 640px) 160px, 90vw" className="h-52 w-full rounded-xl sm:h-28 sm:w-40" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-mut">{bike.marca}</p>
                    <Link href={l(`/bicicletas-electricas/${bike.slug}/`)}>
                      <h3 className="font-bold text-ink hover:text-acc-d">{bike.modelo}</h3>
                    </Link>
                    <p className="mt-1.5 text-sm text-mut">{motivo}</p>
                  </div>
                  <div className="flex flex-col gap-2 sm:items-end">
                    <span className="text-lg font-bold text-ink">{precio0(bike.precio)}</span>
                    {oferta && (
                      <AffiliateLink
                        oferta={oferta}
                        merchantName={merchantName}
                        className="inline-flex items-center justify-center rounded-full bg-acc px-4 py-3.5 text-sm sm:py-2 font-bold text-dark transition-opacity hover:opacity-90"
                      >
                        {ofertaCtaLabel(oferta, { lang, discountPct })}
                      </AffiliateLink>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <h2 className="text-xl font-bold text-ink">{t("Preguntas frecuentes", "Frequently asked questions")}</h2>
          <div className="mt-5 flex flex-col divide-y divide-line rounded-2xl border border-line">
            {mejor.faq.map((item) => (
              <FaqItemRow key={item.pregunta} pregunta={item.pregunta}>
                <p className="text-[15px] max-sm:leading-relaxed text-mut sm:mt-1.5 sm:text-sm">{item.respuesta}</p>
              </FaqItemRow>
            ))}
          </div>
          {mejor.relacionados && (
            <div className="mt-10">
              <Relacionados lang={lang} ids={mejor.relacionados} />
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
