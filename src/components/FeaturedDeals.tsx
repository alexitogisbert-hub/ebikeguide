import Link from "next/link";
import { EBG_DATA } from "@/data/ebg-data";
import { BikeDealCard } from "./BikeDealCard";
import { ArrowRightIcon } from "./icons";
import { scoreBikes } from "@/domain/scoring";

export function FeaturedDeals() {
  const deals = EBG_DATA.bikes.filter((b) => b.destacada).slice(0, 4);

  const topScored = scoreBikes(EBG_DATA.bikes)
    .sort((a, b) => b.puntuacion - a.puntuacion)
    .slice(0, 4)
    .map((s) => EBG_DATA.bikes.find((b) => b.id === s.bikeId)!)
    .filter((b) => !deals.some((d) => d.id === b.id));

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-16">
      {deals.length > 0 && (
        <>
          <div className="flex items-center justify-between sm:items-end gap-4">
            <h2 className="text-[22px] leading-[1.333] font-extrabold tracking-[-0.02em] text-ink sm:text-[28px]">
              {deals.length === 1 ? "Oferta de la semana" : "Ofertas destacadas"}
            </h2>
            <Link
              href="/ofertas/"
              className="-my-2 flex shrink-0 items-center gap-1 py-2 text-sm sm:my-0 sm:py-0 font-semibold text-acc-d hover:text-ink"
            >
              Ver todas <ArrowRightIcon className="size-3.5" />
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
              Mejor puntuadas
            </h2>
            <Link
              href="/bicicletas-electricas/"
              className="-my-2 flex shrink-0 items-center gap-1 py-2 text-sm sm:my-0 sm:py-0 font-semibold text-acc-d hover:text-ink"
            >
              Ver catálogo <ArrowRightIcon className="size-3.5" />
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
