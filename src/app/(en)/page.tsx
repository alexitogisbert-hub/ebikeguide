import { LANG_STORAGE_KEY } from "@/lib/i18n";
import { Home, metadata as meta } from "@/views/Home";

export const metadata = meta("en");

/** La portada se abre en inglés, salvo para quien ya eligió español en este navegador. */
const RESPETAR_ELECCION = `try{if(localStorage.getItem("${LANG_STORAGE_KEY}")==="es")location.replace("/es/"+location.search+location.hash)}catch(e){}`;

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: RESPETAR_ELECCION }} />
      <Home lang="en" />
    </>
  );
}
