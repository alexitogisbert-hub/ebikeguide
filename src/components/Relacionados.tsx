import Link from "next/link";
import { i18n, type Lang } from "@/lib/i18n";

/** Enlaces a otras guías y selecciones, a partir de sus ids. El texto es el título de cada página. */
export function Relacionados({ lang, ids }: { lang: Lang; ids?: string[] }) {
  const { data, t, l } = i18n(lang);
  const enlaces = [
    ...data.guias.map((g) => ({ id: g.id, titulo: g.titulo, href: `/guias/${g.slug}/` })),
    ...data.mejores.map((m) => ({ id: m.id, titulo: m.titulo, href: `/mejores-bicicletas-electricas/${m.slug}/` })),
  ].filter((e) => ids?.includes(e.id));
  if (enlaces.length === 0) return null;

  return (
    <nav aria-label={t("Contenido relacionado", "Related content")}>
      <h2 className="text-xl font-bold text-ink">{t("Sigue leyendo", "Keep reading")}</h2>
      <ul className="mt-3 flex flex-col">
        {enlaces.map((e) => (
          <li key={e.id}>
            <Link href={l(e.href)} className="inline-block py-2 text-[15px] font-semibold text-acc-d hover:text-ink">
              {e.titulo} →
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
