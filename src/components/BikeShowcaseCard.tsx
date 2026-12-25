"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatAutonomia } from "@/domain/comparator";
import { SinCortar } from "@/components/SinCortar";
import { BikeImage } from "./BikeImage";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

const ROTATE_MS = 3200;

export function BikeShowcaseCard() {
  const { data, t, l, label, precio0 } = useI18n();
  const bikes = data.bikes;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % bikes.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, bikes.length]);

  const bike = bikes[index];

  function goTo(next: number) {
    setIndex((next + bikes.length) % bikes.length);
  }

  return (
    <div className="animate-ebg-in flex h-full flex-col justify-between rounded-3xl bg-dark p-5 text-white sm:p-10">
      <div>
        <h2 className="text-2xl font-extrabold tracking-[-0.02em] sm:text-[28px]">
          <SinCortar>{t("Las mejores bicicletas eléctricas según tu perfil", "The best e-bikes for you")}</SinCortar>
        </h2>
        <p className="mt-2 max-w-[38ch] text-[15px] text-white/70 sm:mt-3 sm:text-sm sm:text-white/65">
          {t("Responde 7 preguntas sobre tu uso y presupuesto y te mostramos las bicicletas mejor puntuadas para ti, con el desglose completo de la nota.", "Answer 7 questions about how you ride and your budget, and we will show you the top-rated bikes for you, with a full breakdown of the score.")}
        </p>
        <Link
          href={l("/encontrar-bicicleta/")}
          className="mt-5 inline-flex items-center justify-center rounded-full bg-acc px-5 py-4 text-base font-bold max-sm:w-full sm:py-3 sm:text-sm sm:font-semibold font-semibold text-dark hover:bg-white"
        >
          {t("Hacer el quiz →", "Take the quiz →")}
        </Link>
      </div>

      {/* Móvil: todas las bicis en un carrusel que se desliza con el dedo. */}
      <div className="mt-6 sm:hidden">
        <ul className="rail [--rail-w:164px]">
          {bikes.map((b) => (
            <li key={b.id}>
              <Link href={l(`/bicicletas-electricas/${b.slug}/`)} className="relative block text-white">
                <BikeImage bike={b} sizes="164px" className="aspect-square w-full rounded-2xl" />
                <span className="absolute left-2 top-2 rounded-full bg-acc px-2 py-0.5 text-xs font-bold text-dark">
                  <span className="sr-only">{t("Puntuación", "Score")} </span>
                  {b.puntuacion.toFixed(1)}
                </span>
                <span className="mt-2 block truncate text-sm font-semibold">
                  {b.marca} {b.modelo}
                </span>
                <span className="block text-sm text-white/70">
                  <span className="font-bold text-acc">{precio0(b.precio)}</span>
                  {b.autonomiaMax !== null && ` · ${formatAutonomia(b)}`}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 hidden sm:block" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label={t("Bici anterior", "Previous bike")}
            onClick={() => goTo(index - 1)}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-acc hover:text-acc sm:size-10"
          >
            <ChevronLeftIcon className="size-4" />
          </button>

          <Link
            key={bike.id}
            href={l(`/bicicletas-electricas/${bike.slug}/`)}
            className="animate-ebg-in group flex min-w-0 flex-1 items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-acc/50 hover:bg-white/[0.08] sm:p-4"
          >
            <div className="relative hidden shrink-0 sm:block">
              <BikeImage bike={bike} className="h-24 w-32 rounded-xl !border-white/10 !bg-white/10 !text-white/60" />
              <span className="absolute -right-2 -top-2 rounded-full bg-acc px-2 py-0.5 text-[11px] font-bold text-dark shadow-sm">
                {bike.puntuacion.toFixed(1)}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-white/50">{bike.marca}</p>
                <span className="shrink-0 rounded-full bg-acc px-2 py-0.5 text-[11px] font-bold text-dark sm:hidden">
                  {bike.puntuacion.toFixed(1)}
                </span>
              </div>
              <p className="truncate font-semibold text-white group-hover:text-acc">{bike.modelo}</p>
              <p className="mt-1 font-bold text-acc">{precio0(bike.precio)}</p>
              <p className="mt-1 text-xs text-white/60">{label(formatAutonomia(bike))}</p>
            </div>
          </Link>

          <button
            type="button"
            aria-label={t("Siguiente bici", "Next bike")}
            onClick={() => goTo(index + 1)}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-acc hover:text-acc sm:size-10"
          >
            <ChevronRightIcon className="size-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap justify-center">
          {bikes.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-label={`${t("Ver", "View")} ${b.marca} ${b.modelo}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className="group flex size-6 items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-acc" : "w-1.5 bg-white/25 group-hover:bg-white/40"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
