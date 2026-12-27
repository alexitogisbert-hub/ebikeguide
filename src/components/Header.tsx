"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useFavorites } from "@/lib/favorites-context";
import { LanguageSwitch } from "./LanguageSwitch";
import { BottomSheet } from "./BottomSheet";
import { ChevronRightIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

/** Menú móvil: lo que no está ya en la barra inferior (TabBar). */
const MENU_LINKS = [
  { es: "Ofertas", en: "Deals", href: "/ofertas/" },
  { es: "Las mejores por categoría", en: "The best by category", href: "/mejores-bicicletas-electricas/" },
  { es: "Guías y consejos", en: "Guides and tips", href: "/guias/" },
  { es: "Calculadora de autonomía", en: "Range calculator", href: "/calculadoras/autonomia/" },
  { es: "Accesorios", en: "Accessories", href: "/accesorios/" },
  { es: "Cómo puntuamos", en: "How we score", href: "/metodologia/" },
  { es: "Sobre nosotros", en: "About us", href: "/sobre-nosotros/" },
];

export function Header() {
  const { data, t, l, label } = useI18n();
  const { favoritos } = useFavorites();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const bikeResults = data.bikes
      .filter((b) => `${b.marca} ${b.modelo} ${b.tipo} ${label(b.tipo)}`.toLowerCase().includes(q))
      .map((b) => ({
        type: t("bici", "bike"),
        href: l(`/bicicletas-electricas/${b.slug}/`),
        title: `${b.marca} ${b.modelo}`,
        subtitle: label(b.tipo),
      }));
    const guiaResults = data.guias
      .filter((g) => `${g.titulo} ${g.categoria}`.toLowerCase().includes(q))
      .map((g) => ({
        type: t("guía", "guide"),
        href: l(`/guias/${g.slug}/`),
        title: g.titulo,
        subtitle: g.categoria,
      }));
    return [...bikeResults, ...guiaResults].slice(0, 6);
  }, [query, data, l, label, t]);

  return (
    <header className="sticky top-0 z-[60] border-b border-line bg-white/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-2 px-5 sm:gap-8 lg:gap-4 sm:h-[68px] sm:px-8">
        <Link href={l("/")} className="flex h-11 items-center whitespace-nowrap text-xl font-extrabold tracking-[-0.03em] text-ink">
          eBike<span className="text-acc-d">Guide</span>
        </Link>

        <nav aria-label={t("Navegación principal", "Main navigation")} className="ml-1.5 hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-5">
          {data.navLinks.map((link) => (
            <Link
              key={link.href}
              href={l(link.href)}
              className="text-[15px] font-medium text-ink/80 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link href={l("/sobre-nosotros/")} className="text-[15px] font-medium text-ink/80 hover:text-ink">
            {t("Sobre nosotros", "About us")}
          </Link>
        </nav>

        <div className="flex-1" />

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <LanguageSwitch corto className="h-11 rounded-full px-2.5 hover:bg-surf hover:text-ink sm:h-10" />
          <button
            type="button"
            aria-label={searchOpen ? t("Cerrar búsqueda", "Close search") : t("Buscar", "Search")}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
            className="flex size-11 sm:size-10 items-center justify-center rounded-full text-ink hover:bg-surf"
          >
            {searchOpen ? <CloseIcon className="size-5" /> : <SearchIcon />}
          </button>

          <Link
            href={l("/favoritos/")}
            aria-label={t("Favoritos", "Favourites")}
            className="relative hidden size-10 items-center justify-center rounded-full text-ink hover:bg-surf lg:flex"
          >
            <HeartIcon />
            {favoritos.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-acc text-[10px] font-bold text-white">
                {favoritos.length}
              </span>
            )}
          </Link>

          <Link
            href={l("/encontrar-bicicleta/")}
            className="ml-1 hidden items-center whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-acc-d sm:flex lg:hidden xl:flex"
          >
            {t("Encontrar mi e-bike", "Find my e-bike")}
          </Link>

          <button
            type="button"
            aria-label={t("Abrir menú", "Open menu")}
            aria-expanded={menuOpen}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen(true);
            }}
            className="-mr-2.5 flex size-11 items-center justify-center rounded-full text-ink hover:bg-surf lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-line bg-white">
          <div className="mx-auto max-w-[1280px] px-5 py-4 sm:px-8">
            <input
              autoFocus
              type="search"
              enterKeyHint="search"
              aria-label={t("Buscar bicis, marcas o guías", "Search bikes, brands or guides")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Busca una bici, una marca o una guía…", "Search for a bike, a brand or a guide…")}
              className="w-full rounded-2xl border border-line bg-surf px-4 py-3 text-sm outline-none focus-visible:border-acc"
            />
            {results.length > 0 && (
              <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line">
                {results.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm hover:bg-surf"
                    >
                      <span>
                        <span className="font-semibold text-ink">{r.title}</span>
                        <span className="ml-2 text-mut">{r.subtitle}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-acc-s px-2 py-0.5 text-xs font-semibold text-acc-d">
                        {r.type}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {query && results.length === 0 && (
              <p className="mt-3 text-sm text-mut">{t("Sin resultados para", "No results for")} “{query}”.</p>
            )}
          </div>
        </div>
      )}

      <BottomSheet open={menuOpen} onClose={() => setMenuOpen(false)} title={t("Menú", "Menu")}>
        <nav aria-label={t("Navegación móvil", "Mobile navigation")}>
          <ul className="divide-y divide-line">
            {MENU_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={l(link.href)}
                  onClick={() => setMenuOpen(false)}
                  className="tactil flex min-h-[52px] items-center justify-between text-base font-semibold text-ink"
                >
                  {t(link.es, link.en)}
                  <ChevronRightIcon className="size-4 text-mut" />
                </Link>
              </li>
            ))}
            <li>
              <LanguageSwitch className="min-h-[52px] w-full" />
            </li>
          </ul>
        </nav>
      </BottomSheet>
    </header>
  );
}
