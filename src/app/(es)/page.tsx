import { LANG_STORAGE_KEY } from "@/lib/i18n";
import { Home, metadata as meta } from "@/views/Home";

export const metadata = meta("es");

/** La portada se abre en español, salvo para quien ya eligió inglés en este navegador. */
const RESPETAR_ELECCION = `try{if(localStorage.getItem("${LANG_STORAGE_KEY}")==="en")location.replace("/en/"+location.search+location.hash)}catch(e){}`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: RESPETAR_ELECCION }} />
      <Home lang="es" />
    </>
  );
}
