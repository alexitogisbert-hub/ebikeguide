"use client";

import Image from "next/image";
import type { Bike } from "@/data/ebg-data";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useI18n } from "@/lib/use-i18n";

const TIPO_LABELS: Record<string, string> = {
  urbana: "urbana",
  plegable: "plegable",
  montana: "de montaña",
  trekking: "de trekking",
  cargo: "de carga",
};

/** `sizes`: ancho real al que se pinta, para que el móvil no descargue la foto a tamaño completo. */
export function BikeImage({
  bike,
  className = "",
  sizes = "(min-width: 1280px) 300px, (min-width: 640px) 45vw, 80vw",
  preload = false,
}: {
  bike: Bike;
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  const { t, label } = useI18n();
  const tipoLabel = TIPO_LABELS[bike.tipo] ?? bike.tipo;
  const alt = t(`${bike.marca} ${bike.modelo} — bicicleta eléctrica ${tipoLabel}`, `${bike.marca} ${bike.modelo} — ${label(bike.tipo)} e-bike`);

  if (bike.imagen) {
    return (
      <div className={`relative overflow-hidden bg-surf ${className}`}>
        <Image
          src={bike.imagen}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover sm:object-contain sm:p-2"
        />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <ImagePlaceholder label={bike.imagenPlaceholder} className="h-full w-full" />
    </div>
  );
}
