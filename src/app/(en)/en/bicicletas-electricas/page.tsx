import { Bicicletas, metadata as meta } from "@/views/Bicicletas";

export const metadata = meta("en");

export default async function Page({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  return <Bicicletas lang="en" categoria={(await searchParams).categoria} />;
}
