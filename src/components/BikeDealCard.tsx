"use client";

import Link from "next/link";
import type { Bike } from "@/data/ebg-data";
import { obtenerBadgePrincipal } from "@/domain/scoring";
import { useFavorites } from "@/lib/favorites-context";
import { AffiliateLink } from "./AffiliateLink";
import { ofertaCtaLabel } from "@/lib/affiliate";
import { i18n, type I18n } from "@/lib/i18n";
import { BikeImage } from "./BikeImage";
import { HeartIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

/** Datos clave en una línea, para decidir sin abrir la ficha. */
function datosClave(bike: Bike, { t, num }: I18n): string {
  return [
    bike.autonomiaMax !== null ? `${t("Hasta", "Up to")} ${bike.autonomiaMax} km` : null,
    bike.pesoKg !== null ? `${num(bike.pesoKg)} kg` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

/**
 * `showBuyCta`: además del botón habitual "Ver análisis", añade un botón
 * primario grande que enlaza directo a la oferta — pensado para los resultados del
 * quiz, donde el usuario ya decidió qué quiere y no debería tener que dar un paso
 * más para llegar a la tienda.
 *
 * `movil`: forma de la tarjeta por debajo de 640px. "fila" (foto a la izquierda) para
 * listas largas; "tarjeta" (foto arriba) para carruseles y destacados. Desde 640px las
 * dos se ven igual.
 */
export function BikeDealCard({
  bike,
  showBuyCta = false,
  movil = "fila",
}: {
  bike: Bike;
  showBuyCta?: boolean;
  movil?: "fila" | "tarjeta";
}) {
  const { lang, data, t, l, label } = useI18n();
  const { isFavorito, toggleFavorito } = useFavorites();
  const favorited = isFavorito(bike.id);
  const badge = obtenerBadgePrincipal(bike);
  const ofertaPrincipal = bike.ofertas[0];
  const merchantPrincipal = ofertaPrincipal
    ? (data.merchants.find((m) => m.id === ofertaPrincipal.merchantId)?.nombre ?? ofertaPrincipal.merchantId)
    : "";
  const fila = movil === "fila";
  const href = l(`/bicicletas-electricas/${bike.slug}/`);

  return (
    <div
      className={`relative rounded-2xl border border-line bg-white transition-shadow duration-200 hover:shadow-lg ${
        fila ? "max-sm:grid max-sm:grid-cols-[124px_minmax(0,1fr)] max-sm:gap-x-3.5 max-sm:p-3" : "max-sm:flex max-sm:flex-col"
      }`}
    >
      <div className={fila ? "max-sm:relative sm:relative" : "relative"}>
        <BikeImage
          bike={bike}
          sizes={`(min-width: 1280px) 300px, (min-width: 640px) 45vw, ${fila ? "124px" : "80vw"}`}
          className={`w-full sm:aspect-square sm:rounded-b-none sm:rounded-t-2xl ${
            fila ? "h-full min-h-[132px] rounded-xl sm:min-h-0" : "aspect-[5/4] rounded-t-2xl"
          }`}
        />
      </div>
      <button
        type="button"
        aria-label={favorited ? t("Quitar de favoritos", "Remove from favourites") : t("Añadir a favoritos", "Add to favourites")}
        aria-pressed={favorited}
        onClick={() => toggleFavorito(bike.id)}
        className={`absolute z-10 flex size-11 items-center justify-center rounded-full hover:bg-white sm:right-3 sm:top-3 sm:size-8 sm:bg-white/90 sm:text-ink ${
          favorited ? "max-sm:text-acc-d" : "text-ink"
        } ${fila ? "right-1 top-1" : "right-2 top-2 bg-white/90"}`}
      >
        <HeartIcon className="size-5 sm:size-4" filled={favorited} />
      </button>

      <div className={fila ? "max-sm:contents sm:p-5" : "p-4 max-sm:flex max-sm:flex-1 max-sm:flex-col sm:p-5"}>
        <div className={fila ? "min-w-0 max-sm:py-0.5" : ""}>
          <p className={`text-xs font-semibold uppercase tracking-wide text-mut ${fila ? "max-sm:pr-9" : ""}`}>
            {bike.marca}
          </p>
          <h2 className={`mt-0.5 font-semibold text-ink max-sm:text-[17px] max-sm:leading-snug ${fila ? "max-sm:pr-9" : ""}`}>
            {/* En móvil toda la tarjeta abre la ficha: el enlace se estira por encima (after). */}
            <Link href={href} className="text-ink hover:text-ink max-sm:after:absolute max-sm:after:inset-0 max-sm:after:rounded-2xl">
              {bike.modelo}
            </Link>
          </h2>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm sm:mt-2">
            <span className="inline-flex items-center rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-white sm:hidden">
              <span className="sr-only">{t("Puntuación", "Score")} </span>
              {bike.puntuacion.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-acc-s px-2 py-0.5 text-xs font-bold text-acc-d">
              <span aria-hidden="true">{badge.emoji}</span>
              {label(badge.etiqueta)}
            </span>
            {bike.esTriciclo && <span className="text-xs font-medium text-mut">{t("Triciclo", "Tricycle")}</span>}
          </div>

          <p className="mt-1.5 text-[13px] text-mut sm:mt-3 sm:text-sm">{datosClave(bike, i18n(lang))}</p>
        </div>

        {showBuyCta && ofertaPrincipal ? (
          <div
            className={`mt-3 flex gap-2 sm:mt-4 sm:flex-col ${fila ? "max-sm:col-span-2" : "flex-col max-sm:mt-auto max-sm:pt-4"}`}
          >
            <AffiliateLink
              oferta={ofertaPrincipal}
              merchantName={merchantPrincipal}
              className={`relative z-10 flex items-center justify-center rounded-full bg-acc text-center text-sm font-bold text-dark transition-opacity hover:opacity-90 max-sm:min-h-12 max-sm:px-3 max-sm:leading-tight sm:py-3 ${
                fila ? "max-sm:order-last max-sm:flex-1" : ""
              }`}
            >
              {ofertaCtaLabel(ofertaPrincipal, lang)}
            </AffiliateLink>
            <Link
              href={href}
              className="relative z-10 flex items-center justify-center rounded-full border border-line text-sm font-semibold text-ink hover:border-ink max-sm:min-h-12 max-sm:px-4 sm:py-2.5"
            >
              {fila ? (
                <>
                  <span className="sm:hidden">{t("Análisis", "Review")}</span>
                  <span className="max-sm:hidden">{t("Leer análisis", "Read review")}</span>
                </>
              ) : (
                t("Leer análisis", "Read review")
              )}
            </Link>
          </div>
        ) : (
          <div className={fila ? "max-sm:hidden" : "max-sm:mt-auto"}>
            <Link
              href={href}
              className="mt-4 flex items-center justify-center rounded-full border border-line py-3 text-sm font-semibold text-ink hover:border-ink sm:py-2.5"
            >
              {t("Ver análisis", "See review")}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
