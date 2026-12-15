"use client";

import Link from "next/link";
import { useFavorites } from "@/lib/favorites-context";
import { BikeDealCard } from "./BikeDealCard";
import { useI18n } from "@/lib/use-i18n";

export function FavoritosClient() {
  const { data, t, l } = useI18n();
  const { favoritos } = useFavorites();
  const bikes = favoritos
    .map((id) => data.bikes.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  if (bikes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-8 text-center sm:p-12">
        <p className="text-sm text-mut">
          {t("Todavía no has guardado ninguna bici. Pulsa el corazón en cualquier bici del catálogo para añadirla aquí.", "You have not saved any bikes yet. Tap the heart on any bike in the catalogue to add it here.")}
        </p>
        <Link
          href={l("/bicicletas-electricas/")}
          className="mt-5 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-acc-d"
        >
          {t("Explorar catálogo", "Browse the catalogue")}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {bikes.map((bike) => (
        <BikeDealCard key={bike.id} bike={bike} />
      ))}
    </div>
  );
}
