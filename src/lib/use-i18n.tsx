"use client";

import { createContext, useContext, type ReactNode } from "react";
import { i18n, type Lang } from "./i18n";

const LangContext = createContext<Lang>("es");

/** Lo pone el layout de cada idioma; así servidor y navegador siempre coinciden. */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

/** Textos, enlaces y datos en el idioma de la página actual. */
export function useI18n() {
  return i18n(useContext(LangContext));
}
