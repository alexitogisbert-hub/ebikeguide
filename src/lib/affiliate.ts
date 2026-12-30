import type { OfertaBike } from "@/data/ebg-data";
import { i18n, type Lang } from "./i18n";

/**
 * Texto del botón de compra. Sin importes, descuentos ni disponibilidad: Amazon Afiliados
 * solo permite mostrarlos si los sirve Amazon o se obtienen con su API.
 */
export function ofertaCtaLabel(oferta: OfertaBike, lang: Lang): string {
  const { t } = i18n(lang);
  if (oferta.affiliateUrl || oferta.urlProducto) return t("Ver precio en Amazon", "See price on Amazon");
  return t("Enlace pendiente", "Link coming soon");
}
