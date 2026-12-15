import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = { title: "404 | eBikeGuide", robots: { index: false } };

/** Dirección que no existe en ningún idioma: aviso en los dos. */
export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <main className="mx-auto flex min-h-[70dvh] max-w-xl flex-col items-center justify-center gap-3 px-5 text-center">
        <h1 className="text-3xl font-extrabold">This page does not exist</h1>
        <p className="text-mut" lang="es">
          Esta página no existe
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {/* Enlaces normales: hay que cargar el diseño de cada idioma desde cero. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="rounded-full bg-acc px-6 py-3.5 text-sm font-bold text-dark">
            Go to the home page
          </a>
          <a href="/es/" lang="es" className="rounded-full border border-line px-6 py-3.5 text-sm font-bold">
            Ir a la portada
          </a>
        </div>
      </main>
    </RootShell>
  );
}
