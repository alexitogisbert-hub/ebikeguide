import type { ReactNode } from "react";
import { SinCortar } from "@/components/SinCortar";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-5 pt-6 sm:px-8 sm:pb-10 sm:pt-16">
      {eyebrow && (
        <span className="hidden items-center sm:inline-flex rounded-full border border-line px-3 py-1 text-xs font-semibold text-mut">
          {eyebrow}
        </span>
      )}
      <h1 className="text-[clamp(30px,4vw,44px)] font-extrabold max-sm:leading-[1.12] sm:mt-4 tracking-[-0.02em] text-ink"><SinCortar>{title}</SinCortar></h1>
      {intro && <p className="mt-2.5 max-w-[65ch] text-[15px] max-sm:leading-relaxed sm:mt-3 sm:text-lg text-mut">{intro}</p>}
      {children}
    </div>
  );
}
