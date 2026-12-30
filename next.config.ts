import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every internal href, canonical tag, and sitemap.ts entry in this project
  // uses a trailing slash — this makes that the canonical served form instead
  // of forcing a 308 redirect on every direct load of those URLs.
  trailingSlash: true,
  // Hay un layout raíz por idioma, así que la página 404 general va aparte (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  // El ranking de montaña solo tenía una bici: se fusionó con su categoría.
  redirects() {
    return ["", "/en"].flatMap((idioma) => [
      {
        source: `${idioma}/mejores-bicicletas-electricas/mejores-ebikes-montana-y-gravel/`,
        destination: `${idioma}/bicicletas-electricas/montana/`,
        statusCode: 301,
      },
      // Temporal: la página vuelve cuando los precios salgan de la API de Amazon.
      {
        source: `${idioma}/ofertas/`,
        destination: `${idioma}/bicicletas-electricas/`,
        statusCode: 302,
      },
    ]);
  },
  images: {
    // bike.imagen is empty today (BikeImage falls back to a placeholder), but
    // the agreed next step is stock photos from Unsplash/Pexels — next/image
    // throws at request time for any hostname not listed here, so this has
    // to be in place before the first real image URL lands in ebg-data.ts.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
