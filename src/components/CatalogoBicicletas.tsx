"use client";

import { useMemo, useState } from "react";
import type { Bike, Categoria } from "@/data/ebg-data";
import { filtrarYOrdenarBikes, type OrdenCriterio } from "@/domain/filters";
import { BikeDealCard } from "./BikeDealCard";
import { BottomSheet } from "./BottomSheet";
import { FilterIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

const ORDEN_OPTIONS: Array<{ id: OrdenCriterio; label: string; en: string; direccion: "asc" | "desc" }> = [
  { id: "precio", label: "Precio: menor a mayor", en: "Price: low to high", direccion: "asc" },
  { id: "autonomia", label: "Autonomía", en: "Range", direccion: "desc" },
  { id: "peso", label: "Peso: menor a mayor", en: "Weight: low to high", direccion: "asc" },
  { id: "valor", label: "Mejor relación calidad-precio", en: "Best value for money", direccion: "desc" },
];

export function CatalogoBicicletas({
  bikes,
  categorias,
  initialCategoriaId = null,
}: {
  bikes: Bike[];
  categorias: Categoria[];
  initialCategoriaId?: string | null;
}) {
  const { t, precio0 } = useI18n();
  const precioMaxCatalogo = useMemo(() => Math.max(...bikes.map((b) => b.precio)), [bikes]);
  const precioMinCatalogo = useMemo(() => Math.min(...bikes.map((b) => b.precio)), [bikes]);

  const [categoriaId, setCategoriaId] = useState<string | null>(initialCategoriaId);
  const [precioMax, setPrecioMax] = useState(precioMaxCatalogo);
  const [ordenId, setOrdenId] = useState<OrdenCriterio>("precio");

  const [filtrosOpen, setFiltrosOpen] = useState(false);
  const filtroPrecioActivo = precioMax < precioMaxCatalogo;

  const orden = ORDEN_OPTIONS.find((o) => o.id === ordenId) ?? ORDEN_OPTIONS[0];

  const resultado = useMemo(
    () =>
      filtrarYOrdenarBikes(
        bikes,
        { categoriaId: categoriaId ?? undefined, precioMax },
        orden.id,
        orden.direccion,
      ),
    [bikes, categoriaId, precioMax, orden],
  );

  return (
    <div>
      {/* En móvil las categorías se deslizan y se quedan fijas bajo la cabecera. */}
      <div className="rail flex items-center gap-2 [--rail-w:auto] max-sm:sticky max-sm:top-14 max-sm:z-30 max-sm:border-b max-sm:border-line max-sm:bg-white max-sm:py-2.5 sm:flex-wrap">
        <button
          type="button"
          onClick={() => setCategoriaId(null)}
          className={`rounded-full border px-4 py-2 text-sm max-sm:min-h-11 font-semibold ${
            categoriaId === null ? "border-acc bg-acc-s text-acc-d" : "border-line text-mut hover:border-ink hover:text-ink"
          }`}
        >
          {t("Todas", "All")}
        </button>
        {categorias.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategoriaId((current) => (current === cat.id ? null : cat.id))}
            className={`rounded-full border px-4 py-2 text-sm max-sm:min-h-11 font-semibold ${
              categoriaId === cat.id ? "border-acc bg-acc-s text-acc-d" : "border-line text-mut hover:border-ink hover:text-ink"
            }`}
          >
            {cat.nombre}
          </button>
        ))}
      </div>

      <div className="mt-6 hidden gap-5 rounded-2xl border border-line p-5 sm:flex sm:flex-row sm:items-center sm:justify-between">
        <label className="block text-sm sm:max-w-xs sm:flex-1">
          <span className="flex justify-between font-medium text-ink">
            <span>{t("Precio máximo", "Maximum price")}</span>
            <span className="text-mut">{precio0(precioMax)}</span>
          </span>
          <input
            type="range"
            min={precioMinCatalogo}
            max={precioMaxCatalogo}
            step={50}
            value={precioMax}
            onChange={(e) => setPrecioMax(Number(e.target.value))}
            className="mt-1.5 w-full"
          />
        </label>

        <label className="block text-sm">
          <span className="font-medium text-ink">{t("Ordenar por", "Sort by")}</span>
          <select
            value={ordenId}
            onChange={(e) => setOrdenId(e.target.value as OrdenCriterio)}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus-visible:border-acc sm:w-64"
          >
            {ORDEN_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {t(o.label, o.en)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 sm:mt-5">
        <p className="text-sm text-mut" aria-live="polite">
          {resultado.length} {resultado.length === 1 ? t("modelo", "model") : t("modelos", "models")}
          <span className="max-sm:hidden">{resultado.length === 1 ? t(" encontrado", " found") : t(" encontrados", " found")}</span>
          {filtroPrecioActivo && <span className="sm:hidden"> · {t("hasta", "up to")} {precio0(precioMax)}</span>}
        </p>
        <button
          type="button"
          onClick={() => setFiltrosOpen(true)}
          className="flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink sm:hidden"
        >
          <FilterIcon className="size-[18px]" />
          {t("Filtrar y ordenar", "Filter and sort")}
          {filtroPrecioActivo && <span className="size-2 rounded-full bg-acc" aria-hidden="true" />}
        </button>
      </div>

      <BottomSheet
        open={filtrosOpen}
        onClose={() => setFiltrosOpen(false)}
        title={t("Filtrar y ordenar", "Filter and sort")}
        footer={
          <button
            type="button"
            onClick={() => setFiltrosOpen(false)}
            className="w-full rounded-full bg-ink py-4 text-base font-semibold text-white"
          >
            {t("Ver", "See")} {resultado.length} {resultado.length === 1 ? t("modelo", "model") : t("modelos", "models")}
          </button>
        }
      >
        <label className="block pt-2">
          <span className="flex items-baseline justify-between font-semibold text-ink">
            {t("Precio máximo", "Maximum price")}
            <span className="text-xl font-extrabold">{precio0(precioMax)}</span>
          </span>
          <input
            type="range"
            min={precioMinCatalogo}
            max={precioMaxCatalogo}
            step={50}
            value={precioMax}
            onChange={(e) => setPrecioMax(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </label>

        <fieldset className="mt-6">
          <legend className="font-semibold text-ink">{t("Ordenar por", "Sort by")}</legend>
          <div className="mt-2 divide-y divide-line">
            {ORDEN_OPTIONS.map((o) => (
              <label key={o.id} className="tactil flex min-h-[52px] items-center justify-between gap-4 text-[15px] text-ink">
                {t(o.label, o.en)}
                <input
                  type="radio"
                  name="orden-movil"
                  checked={ordenId === o.id}
                  onChange={() => setOrdenId(o.id)}
                  className="size-5 accent-acc-d"
                />
              </label>
            ))}
          </div>
        </fieldset>
      </BottomSheet>

      {resultado.length > 0 ? (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {resultado.map((bike) => (
            <BikeDealCard key={bike.id} bike={bike} showBuyCta />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-8 sm:mt-10 sm:p-10 text-center text-sm text-mut">
          {t("Ningún modelo cumple estos filtros. Prueba a subir el precio máximo o cambiar de categoría.", "No models match these filters. Try raising the maximum price or changing category.")}
        </p>
      )}
    </div>
  );
}
