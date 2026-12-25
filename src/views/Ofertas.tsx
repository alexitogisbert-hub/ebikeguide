import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { BikeDealCard } from "@/components/BikeDealCard";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Ofertas en bicicletas eléctricas", "E-bike deals"),
    description: t("Bicicletas eléctricas con descuento, ordenadas por porcentaje de rebaja.", "Discounted electric bikes, sorted by percentage off."),
    path: "/ofertas/",
  });
}

function descuentoPct(precio: number, precioAnterior: number) {
  return Math.round((1 - precio / precioAnterior) * 100);
}

export function Ofertas({ lang }: { lang: Lang }) {
  const { data, t, l } = i18n(lang);
  const bikesConDescuento = data.bikes
    .filter((b): b is typeof b & { precioAnterior: number } => Boolean(b.precioAnterior && b.precioAnterior > b.precio))
    .sort((a, b) => descuentoPct(b.precio, b.precioAnterior) - descuentoPct(a.precio, a.precioAnterior));

  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Ofertas", "Deals")}
          title={t("Bicicletas eléctricas con descuento", "E-bikes on sale")}
          intro={
            bikesConDescuento.length > 0
              ? t(
                  `${bikesConDescuento.length} modelos con precio rebajado, de mayor a menor descuento.`,
                  `${bikesConDescuento.length} models at a reduced price, from the biggest to the smallest discount.`,
                )
              : t("Todavía no tenemos descuentos verificados que mostrar — los precios de cada ficha son orientativos, investigados por búsqueda web.", "We have no verified discounts to show yet. The prices on each page are indicative and were researched online.")
          }
        />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          {bikesConDescuento.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {bikesConDescuento.map((bike) => (
                <BikeDealCard key={bike.id} bike={bike} showBuyCta />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-mut">
              {t("Vuelve más adelante, o explora el", "Come back later, or browse the")}{" "}
              <Link href={l("/bicicletas-electricas/")} className="underline hover:text-ink">
                {t("catálogo completo", "full catalogue")}
              </Link>
              .
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
