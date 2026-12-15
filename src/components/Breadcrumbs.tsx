"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { data, l } = useI18n();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${data.meta.dominio}${l(item.href)}` } : {}),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[1280px] px-5 pt-3 text-[13px] text-mut sm:px-8 sm:pt-6 sm:text-sm">
        <ol className="flex items-center gap-1.5 max-sm:overflow-hidden max-sm:whitespace-nowrap sm:flex-wrap">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={item.label} className={`flex items-center gap-1.5 ${isLast ? "max-sm:min-w-0" : "max-sm:shrink-0"}`}>
                {i > 0 && <span aria-hidden="true" className="text-line">/</span>}
                {item.href && !isLast ? (
                  <Link href={l(item.href)} className="hover:text-ink max-sm:py-2">
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-ink max-sm:truncate" : ""} aria-current={isLast ? "page" : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
