import type { Metadata } from "next";
import { BicicletaSlug, metadata, slugs } from "@/views/BicicletaSlug";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return slugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <BicicletaSlug lang="en" slug={(await params).slug} />;
}
