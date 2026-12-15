"use client";

import { useFavorites } from "@/lib/favorites-context";
import { HeartIcon } from "./icons";
import { useI18n } from "@/lib/use-i18n";

export function FavoriteButton({ bikeId, className }: { bikeId: string; className?: string }) {
  const { t } = useI18n();
  const { isFavorito, toggleFavorito } = useFavorites();
  const favorited = isFavorito(bikeId);

  return (
    <button
      type="button"
      aria-label={favorited ? t("Quitar de favoritos", "Remove from favourites") : t("Añadir a favoritos", "Add to favourites")}
      aria-pressed={favorited}
      onClick={() => toggleFavorito(bikeId)}
      className={className}
    >
      <HeartIcon filled={favorited} />
    </button>
  );
}
