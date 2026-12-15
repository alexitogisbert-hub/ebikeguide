import type { Metadata } from "next";
import { localHref, type Lang } from "./i18n";

export function pageMetadata({
  lang,
  title,
  description,
  path,
}: {
  lang: Lang;
  title: string;
  description: string;
  /** Ruta sin idioma (p. ej. "/comparador/"): de ella salen la canónica y la versión en el otro idioma. */
  path: string;
}): Metadata {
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
      languages: { en: localHref("en", path), es: localHref("es", path), "x-default": localHref("en", path) },
    },
  };
}
