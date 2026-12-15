import type { Metadata } from "next";
import { MejorDetalle, metadata, slugs } from "@/views/MejorDetalle";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return slugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadata("es", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <MejorDetalle lang="es" slug={(await params).slug} />;
}
