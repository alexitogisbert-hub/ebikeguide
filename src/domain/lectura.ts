import type { BloqueGuia } from "@/data/ebg-data";

/** Palabras por minuto de un lector adulto medio. */
const PALABRAS_POR_MINUTO = 200;

function textoDe(bloque: BloqueGuia): string {
  if (typeof bloque === "string") return bloque;
  if ("h2" in bloque) return bloque.h2;
  if ("lista" in bloque) return bloque.lista.join(" ");
  return [bloque.tabla.cabecera, ...bloque.tabla.filas].flat().join(" ");
}

/** Minutos de lectura calculados a partir del texto real de la guía, nunca escritos a mano. */
export function minutosLectura(cuerpo: BloqueGuia[]): number {
  const palabras = cuerpo.map(textoDe).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / PALABRAS_POR_MINUTO));
}
