import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SinCortar } from "@/components/SinCortar";
import { PageHeader } from "@/components/PageHeader";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Mejores bicicletas eléctricas por categoría (2026)", "Best Electric Bikes by Category (2026)"),
    description: t("Selecciones por categoría y presupuesto, con criterios explicados y preguntas frecuentes.", "Picks by category and budget, with the criteria explained and frequently asked questions."),
    path: "/mejores-bicicletas-electricas/",
  });
}

export function Mejores({ lang }: { lang: Lang }) {
  const { data, t, l } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Selecciones", "Our picks")}
          title={t("Las mejores bicicletas eléctricas", "The best electric bikes")}
          intro={t("No hay una única «mejor» bicicleta eléctrica: hay selecciones honestas por categoría y presupuesto, con el motivo explicado.", "There is no single “best” e-bike: these are honest picks by category and budget, with the reason explained.")}
        />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3 sm:gap-6">
            {data.mejores.map((mejor) => (
              <Link
                key={mejor.id}
                href={l(`/mejores-bicicletas-electricas/${mejor.slug}/`)}
                className="overflow-hidden rounded-2xl border border-line transition-shadow duration-200 hover:shadow-lg"
              >
                <ImagePlaceholder label={mejor.imagenPlaceholder} className="h-[160px] w-full max-sm:hidden" />
                <div className="p-5">
                  <h2 className="font-bold text-ink"><SinCortar>{mejor.titulo}</SinCortar></h2>
                  <p className="mt-2 text-sm text-mut">{mejor.resumen}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
