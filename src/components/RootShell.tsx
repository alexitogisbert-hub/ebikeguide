import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { EBG_DATA } from "@/data/ebg-data";
import { FavoritesProvider } from "@/lib/favorites-context";
import type { Lang } from "@/lib/i18n";
import { LangProvider } from "@/lib/use-i18n";
import { CookieConsentBanner } from "./CookieConsentBanner";
import { GoogleAnalytics } from "./GoogleAnalytics";
import { TabBar } from "./TabBar";
import "@/app/globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const rootMetadata: Metadata = { metadataBase: new URL(EBG_DATA.meta.dominio) };

export const rootViewport: Viewport = {
  themeColor: "#ffffff",
  // Deja que la barra inferior llegue hasta el borde en iPhone (usa safe-area-inset).
  viewportFit: "cover",
};

/** <html> común a los dos idiomas; cada uno tiene su layout para declarar bien `lang`. */
export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${manrope.variable}`}>
      <body className="bg-white text-ink font-sans antialiased">
        <LangProvider lang={lang}>
          <FavoritesProvider>
            {children}
            <TabBar />
          </FavoritesProvider>
          <CookieConsentBanner />
        </LangProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
