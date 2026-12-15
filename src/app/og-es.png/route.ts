import { ogHome } from "@/views/og-home";

export const dynamic = "force-static";

/** Imagen al compartir enlaces (la pone lib/seo.ts); las fichas tienen la suya propia. */
export function GET() {
  return ogHome("es");
}
