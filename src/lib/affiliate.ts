import type { OfertaBike } from "@/data/ebg-data";
import { i18n, type Lang } from "./i18n";

/**
 * Texto del CTA para una oferta. La urgencia (descuento, pocas unidades) solo se aplica
 * cuando hay affiliateUrl — es decir, cuando el clic genera comisión. Un enlace sin
 * afiliación se queda con un texto neutro para no sobrevender algo que no nos beneficia.
 */
export function ofertaCtaLabel(oferta: OfertaBike, opts: { lang: Lang; discountPct?: number | null }): string {
  const { t } = i18n(opts.lang);
  if (oferta.affiliateUrl) {
    if (oferta.disponibilidad === "pocas") return t("Comprar antes de que se agote", "Buy before it sells out");
    if (opts.discountPct) return t(`Comprar con -${opts.discountPct}% de descuento`, `Buy with ${opts.discountPct}% off`);
    return t("Ver precio y comprar", "See price and buy");
  }
  if (oferta.urlProducto) return t("Ver precio actual en Amazon", "See current price on Amazon");
  return t("Enlace pendiente", "Link coming soon");
}
