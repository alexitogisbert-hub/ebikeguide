"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/use-i18n";

const STORAGE_KEY = "ebg:cookies-consent";

export function CookieConsentBanner() {
  const { t, l } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Deliberately deferred to after mount: reading localStorage during render would
    // desync the client's first render from the server-rendered HTML.
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setVisible(true);
      }
    } catch {
      // localStorage no disponible: no mostramos el banner en vez de romper la página.
    }
  }, []);

  function choose(value: "granted" | "denied") {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
      // Avisa a GoogleAnalytics (montado aparte en el layout) para que se active sin
      // necesidad de recargar la página si el usuario acepta.
      window.dispatchEvent(new Event("ebg:consent-changed"));
    } catch {
      // Si no se puede guardar, el banner volverá a aparecer en la próxima visita — no es grave.
    }
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t("Aviso de cookies", "Cookie notice")}
      className="fixed z-50 border-line bg-white max-sm:inset-x-3 max-sm:bottom-[calc(var(--tabbar)+var(--safe-b)+12px)] max-sm:rounded-3xl max-sm:border max-sm:shadow-[0_8px_30px_rgba(11,17,16,0.18)] sm:inset-x-0 sm:bottom-0 sm:border-t sm:bg-white/95 sm:backdrop-blur-md sm:max-lg:bottom-[calc(var(--tabbar)+var(--safe-b))]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3 p-4 sm:flex-row sm:items-center sm:px-8 sm:justify-between">
        <p className="text-sm text-mut">
          {t("Usamos Google Analytics para saber cuánta gente visita la web, solo si lo aceptas.", "We use Google Analytics to see how many people visit the site, only if you accept.")}{" "}
          <span className="max-sm:hidden">
            {t("Tus favoritos se guardan en este navegador sin necesidad de cookies. Al seguir un enlace hacia una tienda, esa tienda puede usar sus propias cookies.", "Your favourites are saved in this browser without cookies. When you follow a link to a shop, that shop may use its own cookies.")}{" "}
          </span>
          <Link href={l("/cookies/")} className="underline hover:text-ink">
            {t("Más información sobre cookies", "More about cookies")}
          </Link>
          .
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded-full border border-line px-5 py-3 sm:py-2.5 text-sm font-semibold text-ink hover:border-ink"
          >
            {t("Rechazar", "Reject")}
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded-full bg-ink px-5 py-3 sm:py-2.5 text-sm font-semibold text-white hover:bg-acc-d"
          >
            {t("Aceptar", "Accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
