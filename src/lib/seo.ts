import type { Metadata } from "next";
import { localHref, type Lang } from "./i18n";

/** Google corta los títulos alrededor de los 60 caracteres. */
export const MAX_TITULO = 60;
const MARCA = " | eBikeGuide";

/** Añade la marca al final solo si cabe: lo importante del título va siempre delante. */
function conMarca(title: string): string {
  return title.length + MARCA.length <= MAX_TITULO ? title + MARCA : title;
}

export function pageMetadata({
  lang,
  title: titulo,
  description,
  path,
}: {
  lang: Lang;
  /** Sin la marca: se añade sola cuando cabe. */
  title: string;
  description: string;
  /** Ruta sin idioma (p. ej. "/comparador/"): de ella salen la canónica y la versión en el otro idioma. */
  path: string;
}): Metadata {
  const title = conMarca(titulo);
  const images = [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "eBikeGuide",
      locale: lang === "en" ? "en_GB" : "es_ES",
      url: localHref(lang, path),
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    alternates: {
      canonical: localHref(lang, path),
      languages: { en: localHref("en", path), es: localHref("es", path), "x-default": localHref("es", path) },
    },
  };
}
