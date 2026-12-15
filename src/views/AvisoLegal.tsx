import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { AvisoLegalEn } from "./textos-en";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Aviso legal | eBikeGuide", "Legal notice | eBikeGuide"),
    description: t("Titularidad del sitio, relación con tiendas y marcas, y cómo funcionan nuestros enlaces de afiliación.", "Site ownership, our relationship with shops and brands, and how our affiliate links work."),
    path: "/aviso-legal/",
  });
}

export function AvisoLegal({ lang }: { lang: Lang }) {
  const { data, t, l } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader eyebrow="Legal" title={t("Aviso legal", "Legal notice")} />
        <article className="mx-auto max-w-[760px] px-5 pb-10 sm:px-8 sm:pb-16">
          {lang === "en" ? (
            <AvisoLegalEn />
          ) : (
            <>
              <div className="mb-8 rounded-2xl border border-line bg-surf p-5 text-sm text-mut">
                Las bicicletas de {data.meta.nombre} son modelos reales a la venta. Sus especificaciones salen de
                información publicada por fabricantes y tiendas, no de pruebas propias, y los precios son orientativos:
                el precio válido es siempre el que muestra la tienda.
              </div>

              <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink">
                <section>
                  <h2 className="text-lg font-bold">Titularidad</h2>
                  <p className="mt-2 text-mut">
                    {data.meta.nombre} ({data.meta.dominio}) es un comparador independiente de bicicletas
                    eléctricas. Contacto:{" "}
                    <a href="mailto:alexgisbertsalminen@gmail.com" className="font-medium text-ink underline hover:text-acc-d">
                      alexgisbertsalminen@gmail.com
                    </a>
                    .
                  </p>
                </section>

                <section>
                  <h2 className="text-lg font-bold">Objeto del sitio</h2>
                  <p className="mt-2 text-mut">
                    Comparamos especificaciones, precios y puntuaciones de bicicletas eléctricas de distintas marcas y
                    tiendas para ayudarte a elegir. No vendemos bicicletas directamente: cada ficha enlaza a las tiendas
                    donde puedes comprarlas.
                  </p>
                </section>

                <section>
                  <h2 className="text-lg font-bold">Relación con marcas y tiendas</h2>
                  <p className="mt-2 text-mut">
                    Ganamos comisión de las tiendas cuando compras a través de nuestros enlaces, nunca de las marcas.
                    Ninguna marca ni tienda puede pagar por una puntuación más alta: el cálculo se hace siempre con la
                    misma tabla de pesos, pública en{" "}
                    <Link href={l("/metodologia/")} className="underline hover:text-acc-d">
                      nuestra metodología
                    </Link>
                    .
                  </p>
                </section>

                <section>
                  <h2 className="text-lg font-bold">Enlaces de afiliación</h2>
                  <p className="mt-2 text-mut">
                    Algunos enlaces hacia tiendas son enlaces de afiliado: si compras a través de ellos, podemos recibir
                    una comisión sin ningún coste adicional para ti. Estos enlaces se marcan técnicamente con{" "}
                    <code className="rounded bg-surf px-1.5 py-0.5">rel=&quot;sponsored nofollow&quot;</code>, tal y como
                    recomiendan Google y los propios programas de afiliación, y se aplica automáticamente a cualquier
                    enlace de este tipo en el sitio.
                  </p>
                </section>

                <section>
                  <h2 className="text-lg font-bold">Propiedad intelectual</h2>
                  <p className="mt-2 text-mut">
                    El diseño, los textos editoriales y el código de este sitio son propiedad de {data.meta.nombre}.
                    Los nombres, logotipos e imágenes de las marcas y bicicletas mencionadas pertenecen a sus respectivos
                    titulares y se usan únicamente con fines informativos y comparativos.
                  </p>
                </section>

                <section>
                  <h2 className="text-lg font-bold">Limitación de responsabilidad</h2>
                  <p className="mt-2 text-mut">
                    Precios, disponibilidad y especificaciones pueden cambiar sin previo aviso por parte de las tiendas y
                    fabricantes. Verifica siempre el precio y las condiciones finales en la web de la tienda antes de
                    comprar.
                  </p>
                </section>
              </div>
            </>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
