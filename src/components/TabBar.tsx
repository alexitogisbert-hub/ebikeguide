"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/lib/favorites-context";
import { BikeIcon, CompareIcon, HeartIcon, HomeIcon, SparkIcon } from "./icons";

const TABS = [
  { href: "/", label: "Inicio", Icon: HomeIcon },
  { href: "/bicicletas-electricas/", label: "Bicis", Icon: BikeIcon },
  { href: "/encontrar-bicicleta/", label: "Mi e-bike", Icon: SparkIcon },
  { href: "/comparador/", label: "Comparar", Icon: CompareIcon },
  { href: "/favoritos/", label: "Favoritos", Icon: HeartIcon },
];

/** Navegación principal en móvil y tablet: siempre al alcance del pulgar. */
export function TabBar() {
  const pathname = usePathname();
  const { favoritos } = useFavorites();

  return (
    <nav
      aria-label="Navegación inferior"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[var(--safe-b)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid h-[var(--tabbar)] max-w-[560px] grid-cols-5">
        {TABS.map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href.slice(0, -1));
          const destacado = href === "/encontrar-bicicleta/";
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`tactil flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                  active ? "text-acc-d" : "text-mut"
                }`}
              >
                <span
                  className={`relative flex h-7 items-center justify-center ${
                    destacado ? "w-11 rounded-full bg-acc text-dark" : "w-7"
                  }`}
                >
                  <Icon className={destacado ? "size-5" : "size-6"} />
                  {href === "/favoritos/" && favoritos.length > 0 && (
                    <span className="absolute -right-1.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-acc-d px-1 text-[10px] font-bold text-white">
                      {favoritos.length}
                    </span>
                  )}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
