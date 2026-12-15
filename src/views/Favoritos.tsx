import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { FavoritosClient } from "@/components/FavoritosClient";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Tus favoritos | eBikeGuide", "Your favourites | eBikeGuide"),
    description: t("Las e-bikes que has guardado como favoritas, guardadas en este navegador.", "The e-bikes you have marked as favourites, saved in this browser."),
    path: "/favoritos/",
  });
}

export function Favoritos({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader eyebrow={t("Favoritos", "Favourites")} title={t("Tus bicis guardadas", "Your saved bikes")} intro={t("Se guardan en este navegador — no necesitas registrarte.", "They are saved in this browser, with no need to sign up.")} />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <FavoritosClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
