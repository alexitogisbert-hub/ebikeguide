import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { PrivacidadEn } from "./textos-en";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Política de privacidad | eBikeGuide", "Privacy policy | eBikeGuide"),
    description: t("Qué datos guardamos, dónde se guardan y qué pasa cuando sigues un enlace hacia una tienda.", "What data we store, where it is kept and what happens when you follow a link to a shop."),
    path: "/privacidad/",
  });
}

export function Privacidad({ lang }: { lang: Lang }) {
  const { data, t, l } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader eyebrow="Legal" title={t("Política de privacidad", "Privacy policy")} />
        <article className="mx-auto max-w-[760px] px-5 pb-10 sm:px-8 sm:pb-16">
          {lang === "en" ? (
            <PrivacidadEn />
          ) : (
          <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink">
            <section>
              <h2 className="text-lg font-bold">Resumen corto</h2>
              <p className="mt-2 text-mut">
                No tienes que crear una cuenta para usar {data.meta.nombre}. Tus favoritos se guardan solo en tu
                propio navegador, no en un servidor nuestro. Usamos Google Analytics para medir las visitas solo si lo
                aceptas en el aviso de cookies; si lo rechazas, no se carga. No usamos cookies de publicidad.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold">Qué guardamos</h2>
              <ul className="mt-2 flex flex-col gap-2 text-mut">
                <li>
                  <span className="font-medium text-ink">Favoritos</span> — las bicis que marcas con el corazón se
                  guardan en el almacenamiento local (<code className="rounded bg-surf px-1.5 py-0.5">localStorage</code>)
                  de tu navegador. Nunca llegan a nuestros servidores ni se comparten con terceros.
                </li>
                <li>
                  <span className="font-medium text-ink">Preferencias de cookies e idioma</span> — si cierras el
                  aviso de cookies o cambias de idioma, guardamos esa elección igualmente en tu navegador para no volver a
                  preguntarte.
                </li>
                <li>
                  <span className="font-medium text-ink">Analítica</span> — solo si pulsas «Aceptar», Google Analytics
                  instala sus cookies y recoge datos de uso, como las páginas que visitas o si pulsas un botón de
                  compra. Esos datos los trata Google. Tienes el detalle en la{" "}
                  <Link href={l("/cookies/")} className="underline hover:text-acc-d">
                    política de cookies
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold">Enlaces a terceros</h2>
              <p className="mt-2 text-mut">
                Cuando sigues un enlace hacia una tienda o fabricante (incluidos los{" "}
                <Link href={l("/aviso-legal/")} className="underline hover:text-acc-d">
                  enlaces de afiliado
                </Link>
                ), sales de {data.meta.nombre} y pasas a estar sujeto a la política de privacidad y cookies de
                ese sitio, que no controlamos.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold">Tus derechos</h2>
              <p className="mt-2 text-mut">
                Como no recogemos datos personales identificables en nuestros propios servidores, no hay un perfil
                tuyo que solicitar, rectificar o eliminar: basta con borrar los datos del sitio desde los ajustes de
                tu navegador para eliminar tus favoritos y preferencias guardadas. Si aceptaste la analítica y quieres
                retirar el permiso, al borrar esos datos se eliminan también las cookies de Google Analytics y el
                aviso te volverá a preguntar. Si en el futuro añadimos registro de usuarios, actualizaremos esta
                página antes de activarlo.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold">Contacto</h2>
              <p className="mt-2 text-mut">
                Para cualquier duda sobre privacidad, escríbenos a{" "}
                <a href="mailto:alexgisbertsalminen@gmail.com" className="font-medium text-ink underline hover:text-acc-d">
                  alexgisbertsalminen@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
