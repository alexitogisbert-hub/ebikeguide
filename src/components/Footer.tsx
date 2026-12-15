import Link from "next/link";
import { EBG_DATA } from "@/data/ebg-data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surf max-lg:pb-[calc(var(--tabbar)+var(--safe-b))]">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-8 sm:items-start sm:justify-between">
          <div>
            <Link href="/" className="text-lg font-extrabold tracking-[-0.03em] text-ink">
              eBike<span className="text-acc-d">Guide</span>
            </Link>
            <p className="mt-3 max-w-[36ch] text-sm text-mut">
              Comparador independiente de bicicletas eléctricas, con puntuaciones calculadas a
              partir de especificaciones reales.
            </p>
          </div>

          <nav aria-label="Navegación de pie de página" className="grid grid-cols-2 gap-x-8 text-[15px] max-sm:[&>a]:py-2.5 sm:flex sm:flex-wrap sm:gap-y-3 sm:text-sm">
            {EBG_DATA.navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-mut hover:text-ink">
                {link.label}
              </Link>
            ))}
            <Link href="/metodologia/" className="text-mut hover:text-ink">
              Metodología
            </Link>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:mt-10 gap-4 border-t border-line pt-6 text-xs text-mut sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} eBikeGuide. Precios orientativos, sujetos a cambios en la tienda.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:[&>a]:py-2.5">
            <p>
              Algunos enlaces son de afiliación.{" "}
              <Link href="/aviso-legal/" className="underline hover:text-ink">
                Más información sobre afiliación
              </Link>
              .
            </p>
            <Link href="/sobre-nosotros/" className="hover:text-ink">
              Sobre nosotros
            </Link>
            <Link href="/aviso-legal/" className="hover:text-ink">
              Aviso legal
            </Link>
            <Link href="/privacidad/" className="hover:text-ink">
              Privacidad
            </Link>
            <Link href="/cookies/" className="hover:text-ink">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
