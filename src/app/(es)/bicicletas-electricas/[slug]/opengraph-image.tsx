import { ogBici } from "@/views/og-bici";
import { slugs } from "@/views/BicicletaSlug";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "eBikeGuide";

export function generateStaticParams() {
  return slugs();
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return ogBici("es", (await params).slug);
}
