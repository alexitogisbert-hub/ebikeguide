import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SinCortar } from "@/components/SinCortar";
import { PageHeader } from "@/components/PageHeader";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { minutosLectura } from "@/domain/lectura";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Guías y consejos sobre bicicletas eléctricas", "E-bike guides and tips"),
    description: t("Guías de compra, mantenimiento y normativa sobre bicicletas eléctricas.", "Buying, maintenance and regulation guides for electric bikes."),
    path: "/guias/",
  });
}

export function Guias({ lang }: { lang: Lang }) {
  const { data, t, l } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader eyebrow={t("Guías", "Guides")} title={t("Guías y consejos sobre bicicletas eléctricas", "E-bike guides and tips")} intro={t("Todo lo que conviene saber antes y después de comprar una bicicleta eléctrica.", "What you should know before and after buying an e-bike.")} />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 sm:gap-6">
            {data.guias.map((guia) => (
              <Link
                key={guia.id}
                href={l(`/guias/${guia.slug}/`)}
                className="overflow-hidden rounded-2xl border border-line transition-shadow duration-200 hover:shadow-lg"
              >
                {guia.imagen ? (
                  <div className="relative h-[160px] w-full">
                    <Image src={guia.imagen} alt={guia.imagenPlaceholder} fill sizes="(min-width: 640px) 400px, 92vw" className="object-cover" />
                  </div>
                ) : (
                  <ImagePlaceholder label={guia.imagenPlaceholder} className="h-[160px] w-full" />
                )}
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-acc-d">{guia.categoria}</p>
                  <h2 className="mt-1.5 font-bold text-ink"><SinCortar>{guia.titulo}</SinCortar></h2>
                  <p className="mt-2 text-sm text-mut">{guia.resumen}</p>
                  <p className="mt-3 text-xs font-medium text-mut">{minutosLectura(guia.cuerpo)} {t("min de lectura", "min read")}</p>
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
