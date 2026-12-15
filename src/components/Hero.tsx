import Image from "next/image";
import Link from "next/link";
import { EBG_DATA } from "@/data/ebg-data";

const MARCAS_ANALIZADAS = Array.from(new Set(EBG_DATA.bikes.map((bike) => bike.marca)));

export function Hero() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-6 sm:px-8 sm:py-14">
      <div className="grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-12">
        <div className="relative max-sm:-mx-5 max-sm:-mt-7 max-sm:rounded-t-[28px] max-sm:bg-white max-sm:px-5 max-sm:pt-6 sm:animate-ebg-in">
          <h1 className="text-[clamp(38px,5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">
            <span className="block">Encuentra tu</span>
            <span className="block">
              e-bike <span className="text-acc-d">ideal</span>
            </span>
          </h1>

          <p className="mt-3 max-w-[46ch] text-base text-mut sm:mt-5 sm:text-lg">
            Comparamos autonomía, motor, confort y precio de decenas de bicicletas
            eléctricas para que elijas con datos, no con marketing.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Link
              href="/encontrar-bicicleta/"
              className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-4 text-base sm:py-3.5 sm:text-sm font-semibold text-white hover:bg-acc-d"
            >
              Descubre mi e-bike →
            </Link>
            <Link
              href="/metodologia/"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3.5 text-[15px] sm:text-sm font-semibold text-ink hover:border-ink"
            >
              Ver cómo funciona
            </Link>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-mut">
            Marcas que analizamos: <span className="normal-case text-ink">{MARCAS_ANALIZADAS.join(" · ")}</span>
          </p>

          <p className="mt-5 hidden max-w-[46ch] text-sm text-mut sm:block">{EBG_DATA.trustItems[0]}.</p>
        </div>

        <div className="relative max-sm:order-first max-sm:-mx-5 max-sm:h-[min(300px,38svh)] sm:hidden lg:block lg:aspect-[3/2] lg:w-full lg:overflow-hidden lg:rounded-[32px]">
          <Image
            src="/hero.webp"
            alt="Persona pedaleando una e-bike urbana al atardecer"
            fill
            sizes="(min-width: 1024px) 600px, 150vw"
            className="object-cover max-sm:object-[18%_50%]"
            preload
          />
        </div>
      </div>
    </section>
  );
}
