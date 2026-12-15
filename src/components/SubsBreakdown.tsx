"use client";

import type { Bike } from "@/data/ebg-data";
import { scoreBikeBreakdown, pesosParaBike } from "@/domain/scoring";
import { useI18n } from "@/lib/use-i18n";

export function SubsBreakdown({ bike }: { bike: Bike }) {
  const { t, label } = useI18n();
  const { desglose } = scoreBikeBreakdown(bike, pesosParaBike(bike));

  return (
    <div className="flex flex-col gap-3">
      {desglose.map((item) => (
        <div key={item.id}>
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-ink">{label(item.label)}</span>
            <span className="text-mut">{item.valor === null ? t("N/D", "N/A") : `${item.valor.toFixed(1)}/10`}</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-surf">
            <div
              className="h-full rounded-full bg-acc"
              style={{ width: `${item.valor === null ? 0 : Math.max(0, Math.min(100, item.valor * 10))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
