import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Accesorios para bicicletas eléctricas", "E-bike accessories"),
    description: t("Casco, candado, luces, alforjas y otros accesorios recomendados para tu bicicleta eléctrica.", "Helmet, lock, lights, panniers and other recommended accessories for your electric bike."),
    path: "/accesorios/",
  });
}

export function Accesorios({ lang }: { lang: Lang }) {
  const { data, t, precio0 } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Accesorios", "Accessories")}
          title={t("Accesorios para tu bicicleta eléctrica", "Accessories for your e-bike")}
          intro={t("Lo esencial para usar tu bicicleta eléctrica con más seguridad y comodidad, con precio aproximado orientativo.", "The essentials for riding your electric bike more safely and comfortably, with approximate prices.")}
        />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3 sm:gap-5">
            {data.accesorios.map((acc) => (
              <div key={acc.id} className="overflow-hidden rounded-2xl border border-line">
                <ImagePlaceholder label={acc.imagenPlaceholder} className="h-[140px] w-full max-sm:hidden" />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-acc-d">{acc.categoria}</p>
                  <h2 className="mt-1 font-semibold text-ink">{acc.nombre}</h2>
                  <p className="mt-2 text-sm text-mut">{acc.paraQue}</p>
                  <p className="mt-2 text-xs text-mut">{acc.nota}</p>
                  <p className="mt-3 font-bold text-ink">{t("Desde", "From")} {precio0(acc.precioAprox)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
