import { EBG_DATA, type EbgData } from "@/data/ebg-data";
import {
  ACCESORIOS_EN,
  BIKES_EN,
  CATEGORIAS_EN,
  GUIAS_EN,
  MEJORES_EN,
  MERCHANTS_EN,
  NAV_EN,
  TRUST_ITEMS_EN,
} from "@/data/ebg-data.en";

export type Lang = "es" | "en";

/** Aquí se recuerda el idioma elegido con el botón de la cabecera. */
export const LANG_STORAGE_KEY = "ebg:idioma";

/**
 * Direcciones por idioma. El inglés es el idioma de entrada (portada en "/"); el resto de
 * páginas en español conservan las direcciones que Google ya tenía indexadas:
 *
 *            portada   resto
 *   inglés   /         /en/comparador/
 *   español  /es/      /comparador/
 */
export function localHref(lang: Lang, path: string): string {
  if (path === "/") return lang === "en" ? "/" : "/es/";
  return lang === "en" ? `/en${path}` : path;
}

/** Ruta sin idioma ("/comparador/"), para enlazar la misma página en el otro idioma. */
export function neutralPath(pathname: string): string {
  if (pathname === "/es" || pathname === "/es/" || pathname === "/en" || pathname === "/en/") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}

/** Textos cortos que devuelve el dominio (puntuación, comparador…), que no sabe de idiomas. */
const LABELS_EN: Record<string, string> = {
  Autonomía: "Range",
  Batería: "Battery",
  Motor: "Motor",
  "Par motor": "Torque",
  Peso: "Weight",
  Precio: "Price",
  Puntuación: "Score",
  "Dato no publicado": "Not published",
  Familiar: "Family",
  "Motor potente": "Powerful motor",
  "Calidad-precio": "Great value",
  "Larga autonomía": "Long range",
  Ligera: "Light",
  "En análisis": "Under review",
  Equilibrada: "Balanced",
  "Rutera Premium": "Premium tourer",
  urbana: "city",
  plegable: "folding",
  montana: "mountain",
  trekking: "trekking",
  cargo: "cargo",
};

const DATA_EN: EbgData = {
  ...EBG_DATA,
  bikes: EBG_DATA.bikes.map((b) => ({ ...b, ...BIKES_EN[b.id] })),
  categorias: EBG_DATA.categorias.map((c) => ({ ...c, ...CATEGORIAS_EN[c.id] })),
  guias: EBG_DATA.guias.map((g) => ({ ...g, ...GUIAS_EN[g.id] })),
  mejores: EBG_DATA.mejores.map((m) => {
    const en = MEJORES_EN[m.id];
    if (!en) return m;
    const { motivos, ...textos } = en;
    return { ...m, ...textos, ganadores: m.ganadores.map((g) => ({ ...g, motivo: motivos[g.bikeId] ?? g.motivo })) };
  }),
  accesorios: EBG_DATA.accesorios.map((a) => ({ ...a, ...ACCESORIOS_EN[a.id] })),
  merchants: EBG_DATA.merchants.map((m) => ({ ...m, nombre: MERCHANTS_EN[m.id] ?? m.nombre })),
  navLinks: EBG_DATA.navLinks.map((n) => ({ ...n, label: NAV_EN[n.href] ?? n.label })),
  trustItems: TRUST_ITEMS_EN,
};

function crear(lang: Lang) {
  const locale = lang === "en" ? "en-IE" : "es-ES";
  const euros = (max: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: max });
  const conCentimos = euros(2);
  const sinCentimos = euros(0);

  return {
    lang,
    locale,
    data: lang === "en" ? DATA_EN : EBG_DATA,
    /** Elige el texto del idioma actual. */
    t: (es: string, en: string) => (lang === "en" ? en : es),
    /** Enlace interno en el idioma actual. */
    l: (path: string) => localHref(lang, path),
    label: (texto: string) => (lang === "en" ? (LABELS_EN[texto] ?? texto) : texto),
    precio: (n: number) => conCentimos.format(n),
    precio0: (n: number) => sinCentimos.format(n),
    num: (n: number) => n.toLocaleString(locale),
  };
}

export type I18n = ReturnType<typeof crear>;

const IDIOMAS: Record<Lang, I18n> = { es: crear("es"), en: crear("en") };

export function i18n(lang: Lang): I18n {
  return IDIOMAS[lang];
}
