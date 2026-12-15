"use client";

import { useEffect, useState } from "react";
import type { OfertaBike } from "@/data/ebg-data";
import { AffiliateLink } from "./AffiliateLink";
import { ofertaCtaLabel } from "@/lib/affiliate";

const priceFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function StickyBuyCta({
  oferta,
  merchantName,
  precio,
  modelo,
  discountPct,
}: {
  oferta: OfertaBike;
  merchantName: string;
  precio: number;
  modelo: string;
  discountPct?: number | null;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("hero-cta");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show the sticky bar when the hero CTA is NOT intersecting
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[45] border-t border-line bg-white pb-[var(--safe-b)] transition-[transform,visibility] duration-300 ease-in-out lg:hidden ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center min-h-[calc(var(--tabbar)+8px)] justify-between gap-3 px-5 py-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium text-mut">{modelo}</p>
          <p className="text-lg font-extrabold leading-tight text-ink">
            {priceFormatter.format(precio)}
          </p>
        </div>
        <AffiliateLink
          oferta={oferta}
          merchantName={merchantName}
          className="flex min-h-12 max-w-[62%] shrink-0 items-center rounded-full bg-acc px-5 text-center text-sm font-bold leading-tight text-dark transition-opacity hover:opacity-90"
        >
          {ofertaCtaLabel(oferta, { discountPct })}
        </AffiliateLink>
      </div>
    </div>
  );
}
