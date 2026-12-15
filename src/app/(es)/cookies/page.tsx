import { Cookies, metadata as meta } from "@/views/Cookies";

export const metadata = meta("es");

export default function Page() {
  return <Cookies lang="es" />;
}
