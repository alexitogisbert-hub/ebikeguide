"use client";

import Image from "next/image";
import Link from "next/link";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ArrowRightIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

export function Categories() {
  const { data, t, l } = useI18n();
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-16">
      <div className="flex items-center justify-between sm:items-end gap-4">
        <h2 className="text-[22px] leading-[1.333] font-extrabold tracking-[-0.02em] text-ink sm:text-[28px]">
          {t("Explora por categorías", "Browse by category")}
        </h2>
        <Link
          href={l("/bicicletas-electricas/")}
          className="-my-2 flex shrink-0 items-center gap-1 py-2 text-sm sm:my-0 sm:py-0 font-semibold text-acc-d hover:text-ink"
        >
          {t("Ver todas", "See all")} <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>

      <div className="rail mt-4 grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5 [--rail-w:196px] sm:mt-6">
        {data.categorias.map((cat) => (
          <Link
            key={cat.id}
            href={l(`/bicicletas-electricas/?categoria=${cat.slug}`)}
            className="group overflow-hidden rounded-2xl border border-line transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            {cat.imagen ? (
              <div className="relative h-[132px] w-full">
                <Image src={cat.imagen} alt={cat.imagenPlaceholder} fill sizes="(min-width: 640px) 250px, 200px" className="object-cover" />
              </div>
            ) : (
              <ImagePlaceholder label={cat.imagenPlaceholder} className="h-[132px] w-full" />
            )}
            <div className="p-4">
              <h3 className="font-semibold text-ink">{cat.nombre}</h3>
              <p className="mt-1 text-sm text-mut">{cat.claim}</p>
              <p className="mt-2 text-xs font-medium text-acc-d">
                {cat.modelosCount} {cat.modelosCount === 1 ? t("modelo", "model") : t("modelos", "models")}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
