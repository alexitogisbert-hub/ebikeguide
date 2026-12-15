"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { compararBikes, MAX_BIKES_COMPARADOR } from "@/domain/comparator";
import { obtenerBadgePrincipal } from "@/domain/scoring";
import { AffiliateLink } from "./AffiliateLink";
import { ofertaCtaLabel } from "@/lib/affiliate";
import { BikeImage } from "./BikeImage";
import { ComparadorMovil } from "./ComparadorMovil";
import { FavoriteButton } from "./FavoriteButton";
import { EBG_DATA } from "@/data/ebg-data";
import { useI18n } from "@/lib/use-i18n";

function parseIds(raw: string | null): string[] {
  if (!raw) return [];
  const validIds = new Set(EBG_DATA.bikes.map((b) => b.id));
  return Array.from(new Set(raw.split(",").filter((id) => validIds.has(id)))).slice(0, MAX_BIKES_COMPARADOR);
}

export function ComparadorClient() {
  const { lang, data, t, l, label, precio0 } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedIds = parseIds(searchParams.get("ids"));

  const comparativa = useMemo(() => compararBikes(data.bikes, selectedIds), [data, selectedIds]);

  function setIds(ids: string[]) {
    const params = ids.length > 0 ? `?ids=${ids.join(",")}` : "";
    router.replace(l(`/comparador/${params}`), { scroll: false });
  }

  function toggleBike(id: string) {
    if (selectedIds.includes(id)) {
      setIds(selectedIds.filter((current) => current !== id));
    } else if (selectedIds.length < MAX_BIKES_COMPARADOR) {
      setIds([...selectedIds, id]);
    }
  }

  return (
    <>
    <ComparadorMovil comparativa={comparativa} onToggle={toggleBike} />
    <div className="max-sm:hidden">
      <div className="rounded-2xl border border-line p-5">
        <p className="text-sm font-semibold text-ink">
          {t("Elige hasta", "Choose up to")} {MAX_BIKES_COMPARADOR} {t("bicis", "bikes")} ({selectedIds.length}/{MAX_BIKES_COMPARADOR})
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.bikes.map((bike) => {
            const selected = selectedIds.includes(bike.id);
            const disabled = !selected && selectedIds.length >= MAX_BIKES_COMPARADOR;
            return (
              <button
                key={bike.id}
                type="button"
                disabled={disabled}
                onClick={() => toggleBike(bike.id)}
                className={`rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                  selected
                    ? "border-acc bg-acc-s text-acc-d"
                    : disabled
                      ? "cursor-not-allowed border-line text-line"
                      : "border-line text-mut hover:border-ink hover:text-ink"
                }`}
              >
                {bike.marca} {bike.modelo}
              </button>
            );
          })}
        </div>
      </div>

      {comparativa.bikes.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-sm text-mut">
          {t("Selecciona al menos una bici arriba para empezar a comparar.", "Select at least one bike above to start comparing.")}
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="w-40" />
                {comparativa.bikes.map((bike) => (
                  <th key={bike.id} className="min-w-[200px] px-3 pb-4 text-left align-bottom">
                    <div className="relative">
                      <BikeImage bike={bike} className="h-28 w-full rounded-xl" />
                      <FavoriteButton
                        bikeId={bike.id}
                        className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-ink hover:bg-white"
                      />
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-acc-s px-2 py-0.5 text-xs font-bold text-acc-d">
                      <span aria-hidden="true">{obtenerBadgePrincipal(bike).emoji}</span>
                      {label(obtenerBadgePrincipal(bike).etiqueta)}
                    </span>
                    <Link href={l(`/bicicletas-electricas/${bike.slug}/`)} className="mt-1.5 block font-semibold text-ink hover:text-acc-d">
                      {bike.marca} {bike.modelo}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBike(bike.id)}
                      className="mt-1 text-xs font-medium text-mut hover:text-ink"
                    >
                      {t("Quitar", "Remove")}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparativa.filas.map((fila) => (
                <tr key={fila.campo} className="border-t border-line">
                  <td className="px-3 py-3 text-sm font-medium text-mut">{label(fila.label)}</td>
                  {fila.valores.map((valor, i) => (
                    <td key={comparativa.bikes[i].id} className="px-3 py-3 text-sm font-semibold text-ink">
                      {fila.campo === "precio" ? precio0(Number(valor)) : label(String(valor))}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-line">
                <td className="px-3 py-3 text-sm font-medium text-mut">{t("Comprar", "Buy")}</td>
                {comparativa.bikes.map((bike) => {
                  const oferta = bike.ofertas[0];
                  const merchant = data.merchants.find((m) => m.id === oferta?.merchantId);
                  const discountPct = bike.precioAnterior
                    ? Math.round((1 - bike.precio / bike.precioAnterior) * 100)
                    : null;
                  return (
                    <td key={bike.id} className="px-3 py-3">
                      {oferta ? (
                        <AffiliateLink
                          oferta={oferta}
                          merchantName={merchant?.nombre ?? oferta.merchantId}
                          className="inline-flex items-center rounded-full bg-acc px-4 py-2 text-xs font-bold text-dark transition-opacity hover:opacity-90"
                        >
                          {ofertaCtaLabel(oferta, { lang, discountPct })}
                        </AffiliateLink>
                      ) : (
                        <span className="text-xs text-mut">{t("Sin oferta", "No offer")}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
    </>
  );
}
