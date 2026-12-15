import { Bicicletas, metadata as meta } from "@/views/Bicicletas";

export const metadata = meta("es");

export default async function Page({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  return <Bicicletas lang="es" categoria={(await searchParams).categoria} />;
}
