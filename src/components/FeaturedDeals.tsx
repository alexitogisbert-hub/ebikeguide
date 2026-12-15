"use client";

import Link from "next/link";
import { BikeDealCard } from "./BikeDealCard";
import { ArrowRightIcon } from "./icons";
import { scoreBikes } from "@/domain/scoring";
import { useI18n } from "@/lib/use-i18n";

export function FeaturedDeals() {
  const { data, t, l } = useI18n();
  const deals = data.bikes.filter((b) => b.destacada).slice(0, 4);

  const topScored = scoreBikes(data.bikes)
    .sort((a, b) => b.puntuacion - a.puntuacion)
    .slice(0, 4)
    .map((s) => data.bikes.find((b) => b.id === s.bikeId)!)
    .filter((b) => !deals.some((d) => d.id === b.id));

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-16">
      {deals.length > 0 && (
        <>
          <div className="flex items-center justify-between sm:items-end gap-4">
            <h2 className="text-[22px] leading-[1.333] font-extrabold tracking-[-0.02em] text-ink sm:text-[28px]">
              {deals.length === 1 ? t("Oferta de la semana", "Deal of the week") : t("Ofertas destacadas", "Featured deals")}
            </h2>
            <Link
              href={l("/ofertas/")}
              className="-my-2 flex shrink-0 items-center gap-1 py-2 text-sm sm:my-0 sm:py-0 font-semibold text-acc-d hover:text-ink"
            >
              {t("Ver todas", "See all")} <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {deals.map((bike) => (
              <BikeDealCard key={bike.id} bike={bike} showBuyCta movil="tarjeta" />
            ))}
          </div>
        </>
      )}

      {topScored.length > 0 && (
        <>
          <div className={`flex items-center justify-between sm:items-end gap-4 ${deals.length > 0 ? "mt-10 sm:mt-12" : ""}`}>
            <h2 className="text-[22px] leading-[1.333] font-extrabold tracking-[-0.02em] text-ink sm:text-[28px]">
              {t("Mejor puntuadas", "Top rated")}
            </h2>
            <Link
              href={l("/bicicletas-electricas/")}
              className="-my-2 flex shrink-0 items-center gap-1 py-2 text-sm sm:my-0 sm:py-0 font-semibold text-acc-d hover:text-ink"
            >
              {t("Ver catálogo", "See catalogue")} <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>

          <div className="rail mt-4 grid grid-cols-1 gap-5 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {topScored.map((bike) => (
              <BikeDealCard key={bike.id} bike={bike} movil="tarjeta" />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
