"use client";

import Link from "next/link";
import { i18n, type I18n } from "@/lib/i18n";
import type { Bike, OfertaBike } from "@/data/ebg-data";
import { BikeImage } from "./BikeImage";
import { FavoriteButton } from "./FavoriteButton";
import { SubsBreakdown } from "./SubsBreakdown";
import { BikeDealCard } from "./BikeDealCard";
import { Breadcrumbs } from "./Breadcrumbs";
import { AffiliateLink } from "./AffiliateLink";
import { ofertaCtaLabel } from "@/lib/affiliate";
import { StickyBuyCta } from "./StickyBuyCta";
import { ArrowRightIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

const SCHEMA_AVAILABILITY: Record<string, string> = {
  disponible: "https://schema.org/InStock",
  pocas: "https://schema.org/LimitedAvailability",
  agotado: "https://schema.org/OutOfStock",
};

const SPEC_ROWS = (bike: Bike, { t }: I18n) => [
  {
    label: t("Batería", "Battery"),
    value: `${bike.bateriaWh != null ? `${bike.bateriaWh} Wh` : "—"} · ${bike.bateriaExtraible === null ? t("extraíble o fija no confirmado", "removable or fixed not confirmed") : bike.bateriaExtraible ? t("extraíble", "removable") : t("fija", "fixed")}`,
  },
  {
    label: t("Autonomía estimada", "Estimated range"),
    value:
      bike.autonomiaMin === null || bike.autonomiaMax === null
        ? t("Dato no publicado por el fabricante", "Not published by the manufacturer")
        : bike.autonomiaMin === bike.autonomiaMax
          ? `${bike.autonomiaMin} km`
          : `${bike.autonomiaMin}-${bike.autonomiaMax} km`,
  },
  { label: "Motor", value: bike.motor },
  { label: t("Par motor", "Torque"), value: bike.parNm === null ? t("Dato no publicado por el fabricante", "Not published by the manufacturer") : `${bike.parNm} Nm` },
  { label: t("Velocidad asistida", "Assisted speed"), value: `${bike.velocidad} km/h` },
  { label: t("Peso", "Weight"), value: bike.pesoKg === null ? t("Dato no publicado por el fabricante", "Not published by the manufacturer") : `${bike.pesoKg} kg` },
  { label: t("Cambios", "Gears"), value: bike.cambios ?? t("Dato no publicado por el fabricante", "Not published by the manufacturer") },
  { label: t("Frenos", "Brakes"), value: bike.frenos ?? t("Dato no publicado por el fabricante", "Not published by the manufacturer") },
  { label: t("Suspensión", "Suspension"), value: bike.suspension ?? t("Dato no publicado por el fabricante", "Not published by the manufacturer") },
  { label: t("Tallas disponibles", "Available sizes"), value: bike.tallas.length > 0 ? bike.tallas.join(", ") : t("Dato no publicado por el fabricante", "Not published by the manufacturer") },
  { label: t("Carga máxima", "Maximum load"), value: bike.cargaMaxima === null ? t("Dato no publicado por el fabricante", "Not published by the manufacturer") : `${bike.cargaMaxima} kg` },
  { label: t("Dimensiones", "Dimensions"), value: bike.dimensiones ?? t("Dato no publicado por el fabricante", "Not published by the manufacturer") },
];

/** Los datos que deciden la compra, en cuadrícula; solo en móvil. */
const datosRapidos = (bike: Bike, { t, num }: I18n) =>
  [
    { label: t("Autonomía", "Range"), value: bike.autonomiaMax === null ? null : `${t("Hasta", "Up to")} ${bike.autonomiaMax} km` },
    { label: t("Batería", "Battery"), value: bike.bateriaWh == null ? null : `${bike.bateriaWh} Wh` },
    { label: t("Peso", "Weight"), value: bike.pesoKg === null ? null : `${num(bike.pesoKg)} kg` },
    { label: t("Par motor", "Torque"), value: bike.parNm === null ? null : `${bike.parNm} Nm` },
  ].filter((dato) => dato.value !== null);

export function BicicletaDetalle({ bikeId }: { bikeId: string }) {
  const { lang, locale, data, t, l, precio } = useI18n();
  const bike = data.bikes.find((b) => b.id === bikeId)!;
  const alternativas = bike.alternativas
    .map((id) => data.bikes.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const discountPct = bike.precioAnterior ? Math.round((1 - bike.precio / bike.precioAnterior) * 100) : null;
  const categoria = data.categorias.find((c) => c.id === bike.categoriaId);
  const ofertaPrincipal = bike.ofertas[0] as OfertaBike | undefined;
  const merchantPrincipal = ofertaPrincipal
    ? (data.merchants.find((m) => m.id === ofertaPrincipal.merchantId)?.nombre ?? ofertaPrincipal.merchantId)
    : "";
  const criteriosConDato = Object.values(bike.subs).filter((v) => typeof v === "number").length;
  const totalCriterios = Object.keys(bike.subs).length;
  const guiasRelacionadas = data.guias.filter((g) => g.productos.includes(bike.id));

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${bike.marca} ${bike.modelo}`,
    description: bike.porQue,
    ...(bike.imagen ? { image: `${data.meta.dominio}${bike.imagen}` } : {}),
    sku: bike.id,
    brand: { "@type": "Brand", name: bike.marca },
    // Sin aggregateRating: no tenemos reseñas ni valoraciones reales de usuarios — nuestra
    // puntuación 0-10 es un cálculo propio a partir de especificaciones, no una valoración
    // agregada de clientes, y marcarla como tal en datos estructurados sería engañoso.
    offers: bike.ofertas.map((oferta) => ({
      "@type": "Offer",
      price: oferta.precio,
      priceCurrency: "EUR",
      availability: SCHEMA_AVAILABILITY[oferta.disponibilidad] ?? "https://schema.org/InStock",
      url: `${data.meta.dominio}${l(`/bicicletas-electricas/${bike.slug}/`)}`,
      seller: {
        "@type": "Organization",
        name: data.merchants.find((m) => m.id === oferta.merchantId)?.nombre ?? oferta.merchantId,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <Breadcrumbs
        items={[
          { label: t("Inicio", "Home"), href: "/" },
          { label: t("Bicicletas", "Bikes"), href: "/bicicletas-electricas/" },
          { label: categoria?.nombre ?? t("Categoría", "Category"), href: `/bicicletas-electricas/${bike.categoriaId}/` },
          { label: `${bike.marca} ${bike.modelo}` },
        ]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-5 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-10 lg:grid-cols-2">
          <div className="relative max-sm:-mx-5">
            <BikeImage
              bike={bike}
              preload
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-[5/4] w-full sm:aspect-[4/3] sm:rounded-[24px]"
            />
            <FavoriteButton
              bikeId={bike.id}
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"
            />
            {discountPct !== null && (
              <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1.5 text-sm font-bold text-white">
                -{discountPct}%
              </span>
            )}
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-mut">{bike.marca}</p>
            <h1 className="mt-1 text-[clamp(28px,4vw,40px)] font-extrabold tracking-[-0.02em] text-ink max-sm:leading-tight">
              {bike.modelo}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full bg-acc-s px-2.5 py-1 text-xs font-bold text-acc-d">
                {bike.puntuacion.toFixed(1)}/10 {t("puntuación", "score")}
              </span>
              {bike.esTriciclo && (
                <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">
                  {t("Triciclo de 3 ruedas", "3-wheeled tricycle")}
                </span>
              )}
              {ofertaPrincipal?.disponibilidad === "pocas" && (
                <span className="rounded-full bg-sale-s px-2.5 py-1 text-xs font-bold text-sale-d">
                  {t("Pocas unidades", "Few left")}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-baseline gap-3 sm:mt-5">
              <span className="text-3xl font-extrabold text-ink">{precio(bike.precio)}</span>
              {bike.precioAnterior && (
                <span className="text-lg text-mut line-through">{precio(bike.precioAnterior)}</span>
              )}
            </div>
            {bike.fechaPrecioComprobado && (
              <p className="mt-1 text-xs text-mut">
                {t("Precio comprobado el", "Price checked on")}{" "}
                {new Date(bike.fechaPrecioComprobado).toLocaleDateString(locale, {
                  timeZone: "UTC",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            )}

            <dl className="mt-4 grid grid-cols-2 gap-2 sm:hidden">
              {datosRapidos(bike, i18n(lang)).map((dato) => (
                <div key={dato.label} className="rounded-2xl bg-surf px-4 py-3">
                  <dt className="text-xs text-mut">{dato.label}</dt>
                  <dd className="text-[17px] font-bold text-ink">{dato.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-mut">{bike.porQue}</p>

            <div id="hero-cta" className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
              {ofertaPrincipal && (
                <AffiliateLink
                  oferta={ofertaPrincipal}
                  merchantName={merchantPrincipal}
                  className="inline-flex items-center justify-center rounded-full bg-acc px-6 py-4 text-base sm:py-3 sm:text-sm font-bold text-dark transition-opacity hover:opacity-90"
                >
                  {ofertaCtaLabel(ofertaPrincipal, { lang, discountPct })}
                </AffiliateLink>
              )}
              {bike.ofertas.length > 1 && (
                <a
                  href="#ofertas"
                  className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3.5 text-sm sm:py-3 font-semibold text-ink hover:border-ink"
                >
                  {t("Ver todas las tiendas", "See all shops")}
                </a>
              )}
              <Link
                href={l(`/comparador/?ids=${bike.id}`)}
                className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3.5 text-sm sm:py-3 font-semibold text-ink hover:border-ink"
              >
                {t("Añadir al comparador", "Add to comparison")}
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t sm:mt-8 border-line pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-acc-d">{t("Ideal para", "Ideal for")}</p>
                <p className="mt-1 text-sm text-ink">{bike.idealPara}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-mut">{t("No es para", "Not for")}</p>
                <p className="mt-1 text-sm text-ink">{bike.noEsPara}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-mut">{t("Mejor para", "Best for")}</p>
                <p className="mt-1 text-sm text-ink">{bike.mejorPara}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-5 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-xl font-bold text-ink">{t("Análisis", "Review")}</h2>
            <p className="mt-3 leading-relaxed text-mut">{bike.analisis}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-6">
              <div className="rounded-2xl border border-line p-5">
                <h3 className="text-sm font-bold text-ink">Pros</h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-ink">
                  {bike.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-acc-s text-[10px] font-bold text-acc-d">
                        +
                      </span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line p-5">
                <h3 className="text-sm font-bold text-ink">{t("Contras", "Cons")}</h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-ink">
                  {bike.contras.map((contra) => (
                    <li key={contra} className="flex items-start gap-2">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-surf text-[10px] font-bold text-mut">
                        −
                      </span>
                      {contra}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="mt-10 text-xl font-bold text-ink">{t("Ficha técnica", "Specifications")}</h2>
            <dl className="mt-4 divide-y divide-line rounded-2xl border border-line">
              {SPEC_ROWS(bike, i18n(lang)).map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-3 text-sm sm:px-5">
                  <dt className="shrink-0 text-mut">{row.label}</dt>
                  <dd className="text-right font-medium text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-sm font-bold text-ink">{t("Desglose de la puntuación", "Score breakdown")}</h2>
              <p className="mt-1 text-xs text-mut">
                {t("Calculado en vivo con los pesos de", "Calculated live using the weights from")}{" "}
                <Link href={l("/metodologia/")} className="underline">
                  {t("nuestra metodología", "our methodology")}
                </Link>
                .
              </p>
              <div className="mt-4">
                <SubsBreakdown bike={bike} />
              </div>
              {criteriosConDato <= 1 && (
                <p className="mt-4 rounded-xl bg-surf px-3 py-2 text-xs text-mut">
                  {t(
                    `Puntuación poco representativa: solo tenemos ${criteriosConDato} de ${totalCriterios} datos objetivos publicados para esta bici, no es un reflejo de mal rendimiento.`,
                    `This score is not very representative: we only have ${criteriosConDato} of ${totalCriterios} published data points for this bike. It does not mean poor performance.`,
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="ofertas" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-5 sm:px-8 sm:py-8">
        <h2 className="text-xl font-bold text-ink">{t("Dónde comprarla", "Where to buy it")}</h2>
        <div className="mt-4 flex flex-col gap-3">
          {bike.ofertas.map((oferta) => {
            const merchant = data.merchants.find((m) => m.id === oferta.merchantId);
            const merchantName = merchant?.nombre ?? oferta.merchantId;
            return (
              <div
                key={oferta.merchantId}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-line p-4 sm:flex-row sm:flex-wrap sm:items-center sm:px-5"
              >
                <div>
                  <p className="font-semibold text-ink">{merchantName}</p>
                  <p className="text-xs text-mut">{oferta.disponibilidad === "agotado"
                      ? t("Agotado", "Sold out")
                      : oferta.disponibilidad === "pocas"
                        ? t("Pocas unidades", "Few left")
                        : t("Disponible", "In stock")}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-ink">{precio(oferta.precio)}</span>
                  <AffiliateLink
                    oferta={oferta}
                    merchantName={merchantName}
                    className={
                      oferta.affiliateUrl || oferta.urlProducto
                        ? "flex items-center justify-center rounded-full bg-acc px-4 py-3.5 text-center text-sm font-bold text-dark transition-opacity hover:opacity-90 max-sm:flex-1 sm:py-2"
                        : "rounded-full border border-line px-4 py-2 text-sm font-semibold text-mut"
                    }
                  >
                    {ofertaCtaLabel(oferta, { lang, discountPct })}
                  </AffiliateLink>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-mut">
          {t("Los enlaces a Amazon llevan nuestro código de afiliado: si compras a través de ellos, Amazon nos paga una pequeña comisión sin coste adicional para ti. Esto nos ayuda a mantener la web. Nunca afecta a la puntuación.", "Amazon links carry our affiliate code: if you buy through them, Amazon pays us a small commission at no extra cost to you. This helps us keep the site running. It never affects the score.")}{" "}
          <Link href={l("/aviso-legal/")} className="underline hover:text-ink">
            {t("Más información sobre afiliación", "More about affiliate links")}
          </Link>
          .
        </p>
      </section>

      {alternativas.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 sm:py-10">
          <h2 className="text-xl font-bold text-ink">{t("Alternativas a considerar", "Alternatives to consider")}</h2>
          <div className="rail mt-4 grid grid-cols-1 gap-5 sm:mt-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {alternativas.map((alt) => (
              <BikeDealCard key={alt.id} bike={alt} showBuyCta movil="tarjeta" />
            ))}
          </div>
        </section>
      )}

      {guiasRelacionadas.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8 sm:py-10">
          <h2 className="text-xl font-bold text-ink">{t("Guías relacionadas", "Related guides")}</h2>
          <div className="mt-5 flex flex-col gap-3">
            {guiasRelacionadas.map((guia) => (
              <Link
                key={guia.id}
                href={l(`/guias/${guia.slug}/`)}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line p-5 transition-shadow hover:shadow-lg"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-mut">{guia.categoria}</p>
                  <h3 className="mt-0.5 font-semibold text-ink">{guia.titulo}</h3>
                  <p className="mt-1 text-sm text-mut">{guia.resumen}</p>
                </div>
                <ArrowRightIcon className="size-4 shrink-0 text-mut" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
        <Link href={l("/bicicletas-electricas/")} className="flex items-center gap-1 text-sm font-semibold text-acc-d max-sm:min-h-11 hover:text-ink">
          {t("Ver todo el catálogo", "See the full catalogue")} <ArrowRightIcon className="size-3.5" />
        </Link>
      </section>

      {ofertaPrincipal && (
        <StickyBuyCta
          oferta={ofertaPrincipal}
          merchantName={merchantPrincipal}
          precio={bike.precio}
          modelo={`${bike.marca} ${bike.modelo}`}
          discountPct={discountPct}
        />
      )}
    </>
  );
}
