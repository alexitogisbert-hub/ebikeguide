"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export function Footer() {
  const { data, t, l } = useI18n();
  return (
    <footer className="border-t border-line bg-surf max-lg:pb-[calc(var(--tabbar)+var(--safe-b))]">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-8 sm:items-start sm:justify-between">
          <div>
            <Link href={l("/")} className="text-lg font-extrabold tracking-[-0.03em] text-ink">
              eBike<span className="text-acc-d">Guide</span>
            </Link>
            <p className="mt-3 max-w-[36ch] text-sm text-mut">
              {t("Comparador independiente de bicicletas eléctricas, con puntuaciones calculadas a partir de especificaciones reales.", "An independent electric bike comparison site, with scores calculated from real specifications.")}
            </p>
          </div>

          <nav aria-label={t("Navegación de pie de página", "Footer navigation")} className="grid grid-cols-2 gap-x-8 text-[15px] max-sm:[&>a]:py-2.5 sm:flex sm:flex-wrap sm:gap-y-3 sm:text-sm">
            {data.navLinks.map((link) => (
              <Link key={link.href} href={l(link.href)} className="text-mut hover:text-ink">
                {link.label}
              </Link>
            ))}
            <Link href={l("/metodologia/")} className="text-mut hover:text-ink">
              {t("Metodología", "Methodology")}
            </Link>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:mt-10 gap-4 border-t border-line pt-6 text-xs text-mut sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} eBikeGuide. {t("Precios orientativos, sujetos a cambios en la tienda.", "Prices are indicative and may change at the shop.")}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:[&>a]:py-2.5">
            <p>
              {t("Algunos enlaces son de afiliación.", "Some links are affiliate links.")}{" "}
              <Link href={l("/aviso-legal/")} className="underline hover:text-ink">
                {t("Más información sobre afiliación", "More about affiliate links")}
              </Link>
              .
            </p>
            <Link href={l("/sobre-nosotros/")} className="hover:text-ink">
              {t("Sobre nosotros", "About us")}
            </Link>
            <Link href={l("/aviso-legal/")} className="hover:text-ink">
              {t("Aviso legal", "Legal notice")}
            </Link>
            <Link href={l("/privacidad/")} className="hover:text-ink">
              {t("Privacidad", "Privacy")}
            </Link>
            <Link href={l("/cookies/")} className="hover:text-ink">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
