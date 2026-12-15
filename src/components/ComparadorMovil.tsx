"use client";

import Link from "next/link";
import { useState } from "react";
import { MAX_BIKES_COMPARADOR, type Comparativa } from "@/domain/comparator";
import { ofertaCtaLabel } from "@/lib/affiliate";
import { AffiliateLink } from "./AffiliateLink";
import { BikeImage } from "./BikeImage";
import { BottomSheet } from "./BottomSheet";
import { CheckIcon, CloseIcon, PlusIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

/** Comparador para pantallas estrechas: cuatro huecos, selector en panel y tabla por bloques. */
export function ComparadorMovil({
  comparativa,
  onToggle,
}: {
  comparativa: Comparativa;
  onToggle?: (id: string) => void;
}) {
  const { lang, data, t, l, label, precio0 } = useI18n();
  const [pickerOpen, setPickerOpen] = useState(false);
  const { bikes, filas } = comparativa;
  const ids = new Set(bikes.map((b) => b.id));
  const lleno = bikes.length >= MAX_BIKES_COMPARADOR;
  const columnas = { gridTemplateColumns: `repeat(${bikes.length}, minmax(0, 1fr))` };

  // Con 1 o 2 bicis cabe todo; con 3 o 4 la tabla se desliza de lado.
  const anchoTabla = `max(100%, ${bikes.length * 136 + 40}px)`;

  return (
    <div className="sm:hidden">
      <div className="grid grid-cols-4 gap-2.5">
        {Array.from({ length: MAX_BIKES_COMPARADOR }, (_, i) => {
          const bike = bikes[i];
          return bike ? (
            <div key={bike.id} className="relative">
              <BikeImage bike={bike} sizes="90px" className="aspect-square w-full rounded-2xl" />
              <button
                type="button"
                aria-label={`${t("Quitar", "Remove")} ${bike.marca} ${bike.modelo}`}
                onClick={() => onToggle?.(bike.id)}
                className="absolute -right-2.5 -top-2.5 flex size-11 items-center justify-center"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-ink text-white">
                  <CloseIcon className="size-3.5" />
                </span>
              </button>
            </div>
          ) : (
            <button
              key={`hueco-${i}`}
              type="button"
              aria-label={t("Añadir una bici", "Add a bike")}
              onClick={() => setPickerOpen(true)}
              className="flex aspect-square w-full items-center justify-center rounded-2xl border-2 border-dashed border-line text-mut"
            >
              <PlusIcon />
            </button>
          );
        })}
      </div>

      {bikes.length < 2 && (
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="mt-4 w-full rounded-full bg-ink py-4 text-base font-semibold text-white"
        >
          {bikes.length === 0 ? t("Elegir bicis", "Choose bikes") : t("Añadir otra para comparar", "Add another to compare")}
        </button>
      )}

      {bikes.length > 0 && (
        <div className="-mx-5 mt-6 overflow-x-auto overscroll-x-contain">
          <div style={{ width: anchoTabla }}>
            <div className="grid gap-3 px-5 pb-4" style={columnas}>
              {bikes.map((bike) => (
                <Link key={bike.id} href={l(`/bicicletas-electricas/${bike.slug}/`)} className="text-ink">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-mut">{bike.marca}</span>
                  <span className="block font-bold leading-snug">{bike.modelo}</span>
                </Link>
              ))}
            </div>

            <dl>
              {filas.map((fila) => (
                <div key={fila.campo} className="border-t border-line pb-3 pt-2.5">
                  <dt className="sticky left-0 w-fit px-5 text-xs font-medium text-mut">{label(fila.label)}</dt>
                  <dd className="mt-0.5 grid gap-3 px-5" style={columnas}>
                    {fila.valores.map((valor, i) => (
                      <span
                        key={bikes[i].id}
                        className={`font-semibold text-ink ${fila.campo === "precio" ? "text-lg font-extrabold" : "text-[15px] leading-snug"}`}
                      >
                        {fila.campo === "precio"
                          ? precio0(Number(valor))
                          : fila.campo === "puntuacion"
                            ? `${Number(valor).toFixed(1)}/10`
                            : label(String(valor))}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid gap-3 border-t border-line px-5 pt-4" style={columnas}>
              {bikes.map((bike) => {
                const oferta = bike.ofertas[0];
                if (!oferta) return <span key={bike.id} className="text-sm text-mut">{t("Sin oferta", "No offer")}</span>;
                const merchant = data.merchants.find((m) => m.id === oferta.merchantId);
                return (
                  <AffiliateLink
                    key={bike.id}
                    oferta={oferta}
                    merchantName={merchant?.nombre ?? oferta.merchantId}
                    className="flex min-h-12 items-center justify-center rounded-full bg-acc px-3 text-center text-[13px] font-bold leading-tight text-dark"
                  >
                    {oferta.affiliateUrl || oferta.urlProducto ? t("Ver precio", "See price") : ofertaCtaLabel(oferta, { lang })}
                  </AffiliateLink>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <BottomSheet
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        title={`${t("Elige bicis", "Choose bikes")} (${bikes.length}/${MAX_BIKES_COMPARADOR})`}
        footer={
          <button
            type="button"
            onClick={() => setPickerOpen(false)}
            className="w-full rounded-full bg-ink py-4 text-base font-semibold text-white"
          >
            {bikes.length > 1 ? t(`Comparar ${bikes.length} bicis`, `Compare ${bikes.length} bikes`) : t("Listo", "Done")}
          </button>
        }
      >
        <ul className="divide-y divide-line">
          {data.bikes.map((bike) => {
            const selected = ids.has(bike.id);
            return (
              <li key={bike.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  disabled={!selected && lleno}
                  onClick={() => onToggle?.(bike.id)}
                  className="tactil flex w-full items-center gap-3.5 py-2.5 text-left disabled:opacity-40"
                >
                  <BikeImage bike={bike} sizes="56px" className="size-14 shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-ink">
                      {bike.marca} {bike.modelo}
                    </span>
                    <span className="block text-sm text-mut">{precio0(bike.precio)}</span>
                  </span>
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? "border-acc-d bg-acc-d text-white" : "border-line text-transparent"
                    }`}
                  >
                    <CheckIcon className="size-4" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </BottomSheet>
    </div>
  );
}
