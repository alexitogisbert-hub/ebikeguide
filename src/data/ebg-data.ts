import { calcularSubsTier, computeWeightedScore, PESOS_POR_TIPO, type MetricasBike } from "@/domain/scoring";

export type PesoPuntuacion = {
  id: string;
  label: string;
  peso: number;
  que: string;
};

export type Merchant = {
  id: string;
  nombre: string;
  tipo: "marketplace" | "retail" | "directo";
  tipoEnlace: "afiliado" | "directo";
};

export type Categoria = {
  id: string;
  slug: string;
  nombre: string;
  /** Nombre completo para H1, títulos y enlaces ("Bicicletas eléctricas urbanas"). */
  nombreCompleto: string;
  claim: string;
  imagen: string;
  imagenPlaceholder: string;
  modelosCount: number;
};

/**
 * 6-10 por criterio, calculado por tramos fijos (ver `calcularSubsTier` en domain/scoring.ts)
 * a partir de especificaciones publicadas. `null` cuando el fabricante no publica el dato.
 */
export type SubPuntuaciones = {
  autonomia: number | null;
  potencia: number | null;
  peso: number | null;
  precio: number | null;
};

export type PerfilUso = {
  llano: number;
  cuestas: number;
  largaDistancia: number;
  carga: number;
  transporte: number;
  offroad: number;
};

export type MotorTipo = "central" | "buje";
export type NivelEquipamiento = "basico" | "medio" | "completo" | "deportivo";
export type Disponibilidad = "disponible" | "pocas" | "agotado";

export type OfertaBike = {
  merchantId: string;
  precio: number;
  disponibilidad: Disponibilidad;
  affiliateUrl: string | null;
  /**
   * URL real del producto (no de afiliado) investigada manualmente, para no perder el
   * trabajo de investigación mientras no haya cuenta de Amazon Associates. En cuanto se
   * apruebe la cuenta, `affiliateUrl` se generará a partir de esta URL real.
   */
  urlProducto: string | null;
  fechaComprobacion: string | null;
  envio: string | null;
  comision: number | null;
};

export type Bike = {
  id: string;
  slug: string;
  marca: string;
  modelo: string;
  tipo: string;
  categoriaId: string;
  /**
   * Precio orientativo de uso interno (nota, quiz y selección de rankings). No se muestra:
   * Amazon Afiliados solo permite enseñar precios servidos por Amazon o por su API. Cuando `precioAproximado` es `true`, viene de investigación web
   * (rango de precio observado, no lectura directa de la ficha de Amazon en el momento de
   * publicar) — usar el extremo inferior del rango investigado, nunca un valor inventado.
   */
  precio: number;
  precioAproximado: boolean;
  bateriaWh: number | null;
  bateriaExtraible: boolean | null;
  /** null si el fabricante no publica una cifra de autonomía para este modelo. */
  autonomia: number | null;
  autonomiaMin: number | null;
  autonomiaMax: number | null;
  motor: string;
  motorTipo: MotorTipo | null;
  parNm: number | null;
  velocidad: number;
  pesoKg: number | null;
  cambios: string | null;
  frenos: string | null;
  suspension: string | null;
  tallas: string[];
  cargaMaxima: number | null;
  dimensiones: string | null;
  nivelEquipamiento: NivelEquipamiento;
  plegable: boolean;
  carga: boolean;
  /** Si es un triciclo de 3 ruedas en vez de una bicicleta de 2 — debe mostrarse claramente. */
  esTriciclo?: boolean;
  puntuacion: number;
  subs: SubPuntuaciones;
  perfil: PerfilUso;
  usosRecomendados: string[];
  mejorPara: string;
  idealPara: string;
  noEsPara: string;
  porQue: string;
  analisis: string;
  pros: string[];
  contras: string[];
  ofertas: OfertaBike[];
  alternativas: string[];
  /**
   * Ruta local (p. ej. "/images/bikes/urbana.jpg") a una foto de stock GENÉRICA de la
   * categoría del producto — no es la foto real de este modelo. No usamos fotos scrapeadas
   * de Amazon/Google Images (riesgo de copyright y puede perjudicar la solicitud de afiliado
   * de Amazon); usamos fotografía editorial con licencia libre (Unsplash/Pexels, uso
   * comercial permitido) descargada y servida desde este proyecto, nunca hotlinked.
   * Vacío ("") mientras no se haya incorporado esa foto: en ese caso los componentes que
   * consumen este campo (ver `BikeImage`) recurren al placeholder de texto de
   * `imagenPlaceholder`. Ver `obtenerImagenAmazonPAAPI` más abajo para el futuro reemplazo
   * por fotos reales de producto vía Amazon Associates.
   */
  imagen: string;
  imagenPlaceholder: string;
  galeria: string[] | null;
  medidasPropias: unknown | null;
  fechaActualizacion: string | null;
  fechaPrecioComprobado: string | null;
  destacada?: boolean;
};

/**
 * Punto de conexión (todavía SIN IMPLEMENTAR) con la Amazon Product Advertising API (PA-API
 * 5.0) para traer la imagen real de producto de un ASIN una vez tengamos una cuenta de
 * Amazon Associates aprobada. La PA-API solo se puede usar con una cuenta de Associates
 * activa y credenciales propias (access key, secret key, partner tag) — no tiene sentido
 * implementarla antes de tener esa cuenta. Cuando la tengamos, esta función sustituirá el
 * uso de `Bike.imagen` (foto de stock genérica) por la foto real del producto.
 * No se llama desde ningún sitio todavía.
 */
export async function obtenerImagenAmazonPAAPI(asin: string): Promise<string | null> {
  throw new Error(
    `obtenerImagenAmazonPAAPI("${asin}"): no implementado — pendiente de cuenta de Amazon Associates y credenciales de la Product Advertising API.`,
  );
}

/** Un párrafo suelto, un subtítulo, una lista o una tabla. */
export type BloqueGuia =
  | string
  | { h2: string }
  | { lista: string[] }
  | { tabla: { cabecera: string[]; filas: string[][] } };

export type Fuente = { titulo: string; url: string };

export type Guia = {
  id: string;
  slug: string;
  categoria: string;
  /** H1 de la guía. */
  titulo: string;
  /** Título para Google, sin marca: máximo 60 caracteres. */
  tituloSeo: string;
  resumen: string;
  imagen: string;
  imagenPlaceholder: string;
  cuerpo: BloqueGuia[];
  /** Fuentes oficiales en las que se apoya la guía. */
  fuentes?: Fuente[];
  productos: string[];
  /** Ids de otras guías o selecciones que enlazar al final. */
  relacionados?: string[];
  fechaPublicacion: string;
  fechaActualizacion?: string;
  destacada?: boolean;
};

export type MejorCriterio = {
  titulo: string;
  descripcion: string;
};

export type MejorGanador = {
  bikeId: string;
  motivo: string;
};

export type MejorFaqItem = {
  pregunta: string;
  respuesta: string;
};

export type Mejor = {
  id: string;
  slug: string;
  /** Categoría del catálogo a la que corresponde esta selección, para enlazarlas entre sí. */
  categoriaId?: string;
  /** H1 de la página. */
  titulo: string;
  /** Título para Google, sin marca: máximo 60 caracteres. */
  tituloSeo: string;
  resumen: string;
  intro: string;
  criterios: MejorCriterio[];
  ganadores: MejorGanador[];
  faq: MejorFaqItem[];
  /** Ids de otras guías o selecciones que enlazar al final. */
  relacionados?: string[];
  imagenPlaceholder: string;
};

export type Accesorio = {
  id: string;
  slug: string;
  nombre: string;
  categoria: string;
  precioAprox: number;
  nota: string;
  paraQue: string;
  imagenPlaceholder: string;
};

export type NavLink = { label: string; href: string };

/**
 * Los pesos del motor de puntuación ahora son dinámicos por categoría — definidos en
 * `PESOS_POR_TIPO` en domain/scoring.ts. Cada categoría (urbana, plegable, montaña,
 * trekking, cargo) pondera autonomía/motor/peso/precio de forma diferente según lo que
 * importa a cada tipo de usuario.
 */

const PERFIL_POR_TIPO: Record<string, PerfilUso> = {
  urbana: { llano: 0.85, cuestas: 0.35, largaDistancia: 0.3, carga: 0.25, transporte: 0.5, offroad: 0.1 },
  plegable: { llano: 0.75, cuestas: 0.3, largaDistancia: 0.25, carga: 0.2, transporte: 0.9, offroad: 0.05 },
  montana: { llano: 0.5, cuestas: 0.85, largaDistancia: 0.6, carga: 0.3, transporte: 0.2, offroad: 0.9 },
  trekking: { llano: 0.65, cuestas: 0.6, largaDistancia: 0.85, carga: 0.45, transporte: 0.35, offroad: 0.35 },
  cargo: { llano: 0.6, cuestas: 0.4, largaDistancia: 0.5, carga: 0.95, transporte: 0.25, offroad: 0.15 },
};

const USOS_POR_TIPO: Record<string, string[]> = {
  urbana: ["ciudad", "commuting"],
  plegable: ["ciudad", "multimodal"],
  montana: ["montaña", "offroad"],
  trekking: ["cicloturismo", "larga distancia"],
  cargo: ["carga", "familiar"],
};

type BikeRaw = Omit<Bike, "subs" | "puntuacion" | "perfil" | "usosRecomendados"> & { tipo: keyof typeof PERFIL_POR_TIPO };

/**
 * Catálogo de 14 e-bikes reales, investigadas por Alex por búsqueda web (no leídas
 * directamente de la ficha de Amazon en el momento de publicar, así que precios y algunas
 * specs son orientativos — ver `precioAproximado` y los `null` en cada bici). Cuando un dato
 * no se pudo confirmar, se deja en `null`/vacío en vez de inventarlo — la UI muestra "Dato no
 * publicado por el fabricante" en esos casos.
 *
 * HITWAY Electric Bike 27.5" (trekking) se investigó pero se ha dejado fuera del catálogo:
 * no se encontró ninguna cifra de precio, ni siquiera aproximada, así que no había forma de
 * publicarla sin inventar un número.
 */
const BIKES_RAW: BikeRaw[] = [
  {
    id: "b01",
    slug: "colorway-bk15",
    marca: "COLORWAY",
    modelo: "BK15",
    tipo: "urbana",
    categoriaId: "urbanas",
    precio: 600,
    precioAproximado: false,
    bateriaWh: 540,
    bateriaExtraible: true,
    autonomia: 60,
    autonomiaMin: 40,
    autonomiaMax: 80,
    motor: "Buje 250 W",
    motorTipo: "buje",
    parNm: null,
    velocidad: 25,
    pesoKg: 23.8,
    cambios: "7 velocidades",
    frenos: "Disco doble",
    suspension: "Horquilla delantera",
    tallas: ["Única"],
    cargaMaxima: 120,
    dimensiones: "188 × 60 × 103 cm",
    nivelEquipamiento: "basico",
    plegable: false,
    carga: false,
    mejorPara: "Urbana sencilla con batería extraíble de 540 Wh y autonomía de 40-80 km.",
    idealPara: "Primer contacto con e-bike urbana con presupuesto muy ajustado.",
    noEsPara: "Quien quiere una ficha completa: el fabricante no publica el par motor, el tipo de frenos ni el peso sin embalaje.",
    porQue: "Batería extraíble de 540 Wh, 7 velocidades, frenos de disco, suspensión delantera y luces.",
    analisis:
      "Urbana sencilla con una batería extraíble de 540 Wh (36V 15Ah) y una autonomía estimada de 40 a 80 km según condiciones. Ruedas de 26 × 2,125\", cuadro de acero de alto carbono, 7 velocidades, frenos de disco y horquilla delantera con suspensión. Varias tiendas indican un peso de 23,8 kg; COLORWAY solo publica el del envío, 30,5 kg. Carga máxima de 120 kg. Incluye bomba, pantalla LCD multifunción y luces delantera y trasera.",
    pros: [
      "Batería extraíble con llave",
      "Batería de 540 Wh con autonomía estimada de 40-80 km",
      "Carga máxima de 120 kg y ruedas de 26\" para estabilidad",
    ],
    contras: [
      "Peso de 23,8 kg según varias tiendas, no confirmado por COLORWAY",
      "Par motor no publicado; frenos de disco sin especificar si hidráulicos o mecánicos",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 600,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0CM93HNTQ?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/COLORWAY-Bicicleta-El%C3%A9ctrica-Extra%C3%ADble-amortiguadores/dp/B0CM93HNTQ",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b02", "b03"],
    imagen: "/bikes/colorway-bk15.webp",
    imagenPlaceholder: "COLORWAY BK15 azul apoyada junto a un carril bici urbano",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: "2026-08-27",
    destacada: false,
  },
  {
    id: "b02",
    slug: "engwe-p275-se",
    marca: "ENGWE",
    modelo: "P275 SE",
    tipo: "urbana",
    categoriaId: "urbanas",
    precio: 899,
    precioAproximado: false,
    bateriaWh: 468,
    bateriaExtraible: true,
    autonomia: 120,
    autonomiaMin: 120,
    autonomiaMax: 120,
    motor: "Buje trasero 250 W, 42 Nm",
    motorTipo: "buje",
    parNm: 42,
    velocidad: 25,
    pesoKg: 24,
    cambios: "Shimano 7v",
    frenos: "Hidráulicos",
    suspension: "Horquilla delantera, tija de sillín con muelle",
    tallas: [],
    cargaMaxima: 120,
    dimensiones: "183 × 68 × 150 cm",
    nivelEquipamiento: "medio",
    plegable: false,
    carga: false,
    mejorPara: "La autonomía anunciada más alta de las urbanas del catálogo, con frenos hidráulicos.",
    idealPara: "Quien prioriza autonomía y frenos hidráulicos en una urbana.",
    noEsPara: "Quien quiere motor central: lleva motor de buje trasero.",
    porQue: "42 Nm de par y frenos hidráulicos, con autonomía anunciada de hasta 120 km.",
    analisis:
      "Es la urbana del catálogo con más autonomía anunciada (hasta 120 km). Motor de buje trasero de 42 Nm con sensor de par, Shimano de 7 velocidades, frenos hidráulicos y doble suspensión (horquilla delantera y tija de sillín con muelle). Pesa 24 kg y mide 183 × 68 × 150 cm montada. Carga máxima de 120 kg. Incluye kit de herramientas.",
    pros: [
      "Autonomía anunciada de hasta 120 km, la más alta de las urbanas",
      "Frenos hidráulicos y Shimano 7v",
      "Sensor de par de 42 Nm y carga máxima de 120 kg",
      "Doble suspensión: horquilla delantera y tija de sillín con muelle",
    ],
    contras: [
      "Motor de buje trasero, no central",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 899,
        disponibilidad: "agotado",
        affiliateUrl: "https://www.amazon.es/dp/B0FF4NRCBY?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/ENGWE-Electrica-Hidr%C3%A1ulico-Neum%C3%A1ticos-P275/dp/B0FF4NRCBY",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b01", "b03"],
    imagen: "/bikes/engwe-p275-se.webp",
    imagenPlaceholder: "ENGWE P275 SE apoyada junto a un carril bici urbano",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b03",
    slug: "onesport-ot07",
    marca: "ONESPORT",
    modelo: "OT07",
    tipo: "urbana",
    categoriaId: "urbanas",
    precio: 729,
    precioAproximado: true,
    bateriaWh: 374,
    bateriaExtraible: true,
    autonomia: 80,
    autonomiaMin: 70,
    autonomiaMax: 90,
    motor: "Central 250 W, 65 Nm",
    motorTipo: "central",
    parNm: 65,
    velocidad: 25,
    pesoKg: 24,
    cambios: "7 velocidades",
    frenos: "Hidráulicos 160 mm",
    suspension: "Horquilla delantera",
    tallas: [],
    cargaMaxima: 120,
    dimensiones: "190 × 67 × 105 cm",
    nivelEquipamiento: "completo",
    plegable: false,
    carga: false,
    mejorPara: "Motor central y frenos hidráulicos en una urbana de entrada.",
    idealPara: "Presupuesto muy ajustado sin renunciar a frenos hidráulicos.",
    noEsPara: "Quien quiere una cifra de batería sin discrepancias entre fuentes.",
    porQue: "Motor central de 65 Nm, el par más alto de las tres urbanas, y frenos hidráulicos.",
    analisis:
      "Monta un motor central de 65 Nm de par, el más alto de las tres urbanas. Cambio de 7 velocidades, frenos hidráulicos de 160 mm y horquilla delantera con suspensión. Incluye guardabarros, portaequipajes, luces, bomba, bocina y kit de herramientas. Pesa 24 kg y mide 190 × 67 × 105 cm. Carga máxima de 120 kg.",
    pros: [
      "Motor central de 65 Nm, el mayor par de las urbanas",
      "Frenos hidráulicos y 7 velocidades",
      "Peso confirmado: 24 kg",
    ],
    contras: [
      "374 Wh de batería, la más baja de las tres urbanas",
      "Suspensión delantera sin marca confirmada",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 729,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0DM26P9J6?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/ONESPORT-Bicicleta-El%C3%A9ctrica-OT07-Hidr%C3%A1ulicos/dp/B0DM26P9J6",
        fechaComprobacion: null,
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b01", "b02"],
    imagen: "/bikes/onesport-ot07.webp",
    imagenPlaceholder: "ONESPORT OT07 aparcada frente a un portal de vivienda",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b04",
    slug: "hitway-bk6sl1",
    marca: "HITWAY",
    modelo: "BK6SL1",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 800,
    precioAproximado: false,
    bateriaWh: 562,
    bateriaExtraible: true,
    autonomia: 110,
    autonomiaMin: 70,
    autonomiaMax: 150,
    motor: "Cubo 250 W, 55 Nm",
    motorTipo: "buje",
    parNm: 55,
    velocidad: 25,
    pesoKg: 29,
    cambios: "7 velocidades",
    frenos: "Disco mecánico",
    suspension: "Horquilla delantera",
    tallas: ["Única"],
    cargaMaxima: 120,
    dimensiones: "164 × 56 × 120 cm",
    nivelEquipamiento: "medio",
    plegable: true,
    carga: false,
    mejorPara: "Quien busca una plegable con mucha autonomía y equipamiento práctico (portaequipajes + bolsa).",
    idealPara: "Desplazamientos diarios y rutas largas donde la autonomía amplia (70-150 km) marca la diferencia.",
    noEsPara: "Quien priorice el peso: 29 kg es pesada para subir escaleras.",
    porQue: "El rango de autonomía anunciado más amplio de las plegables del catálogo (70-150 km) con batería de 562 Wh.",
    analisis:
      "Cuadro de aluminio plegable de 20\" con motor de 250 W, batería extraíble de 562 Wh (36 V / 15,6 Ah) y autonomía declarada de 70-150 km. Frenos de disco mecánico, suspensión delantera, 7 velocidades y carga máxima de 120 kg. Incluye portaequipajes delantero, bolsa trasera, control por App, pantalla LCD y protección IP54. Pesa 29 kg.",
    pros: [
      "Autonomía declarada muy amplia (70-150 km) con 562 Wh",
      "Batería extraíble",
      "Equipamiento práctico incluido: portaequipajes, bolsa, bomba, candado",
    ],
    contras: [
      "29 kg: pesada para una plegable",
      "Frenos de disco mecánico, no hidráulicos",
      "Par motor no publicado",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 800,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0DHZK2YDD?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0DHZK2YDD",
        fechaComprobacion: null,
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b05", "b06"],
    imagen: "/bikes/hitway-bk6sl1.webp",
    imagenPlaceholder: "HITWAY BK6SL1 plegada en negro junto a una bolsa de transporte",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b05",
    slug: "ado-air20-pro",
    marca: "ADO",
    modelo: "Air20 Pro",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 1699,
    precioAproximado: false,
    bateriaWh: 346,
    bateriaExtraible: true,
    autonomia: 100,
    autonomiaMin: 100,
    autonomiaMax: 100,
    motor: "Buje Bafang 250 W, 50 Nm",
    motorTipo: "buje",
    parNm: 50,
    velocidad: 25,
    pesoKg: 19,
    cambios: "Automático interno Bafang 2v",
    frenos: "Disco hidráulico",
    suspension: "Horquilla delantera ajustable con bloqueo",
    tallas: ["Única"],
    cargaMaxima: 120,
    dimensiones: "85 × 48 × 67 cm (plegada)",
    nivelEquipamiento: "completo",
    plegable: true,
    carga: false,
    mejorPara: "Plegable ligera con transmisión por correa, NFC y nivel de acabado alto.",
    idealPara: "Quien pliega y carga la bici a menudo: cada kilo cuenta y la correa no necesita engrase.",
    noEsPara: "Quien prioriza autonomía larga por encima de todo: 100 km anunciados sin desglose de condiciones.",
    porQue: "19 kg con transmisión por correa de carbono, motor Bafang de 50 Nm con sensor de par, pantalla IPS NFC e IPX6.",
    analisis:
      "Versión 2026 de la Air20 Pro. Con 19 kg es una de las plegables más ligeras del catálogo. Motor de buje Bafang de 50 Nm con sensor de par y cambio automático interno de 2 velocidades. Transmisión por correa de fibra de carbono, sin cadena que engrasar. Pantalla IPS a color de 2,4\" con desbloqueo NFC, certificación IPX6 (pantalla IPX7). Frenos de disco hidráulicos y horquilla ajustable con bloqueo. Plegada mide 85 × 48 × 67 cm. Incluye cesta delantera plegable y portaequipajes trasero con sistema MIK.",
    pros: [
      "19 kg, una de las plegables más ligeras del catálogo",
      "Transmisión por correa de fibra de carbono, sin cadena que engrasar",
      "Motor Bafang 50 Nm con sensor de par y cambio automático interno 2v",
      "Pantalla IPS NFC, IPX6, cesta y portaequipajes MIK incluidos",
    ],
    contras: [
      "Autonomía anunciada (100 km) sin desglose de condiciones de prueba",
      "Plegada suma 200 cm (85 × 48 × 67): supera los 180 cm que Renfe admite como equipaje de mano",
      "Motor de buje, no central",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 1699,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0GCZ6SVDV?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0GCZ6SVDV",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b04", "b06"],
    imagen: "/bikes/ado-air20-pro.webp",
    imagenPlaceholder: "ADO Air20 Pro plegada en un andén de tren",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b06",
    slug: "legend-siena",
    marca: "LEGEND EBIKES",
    modelo: "Siena",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 1399.95,
    precioAproximado: false,
    bateriaWh: 470,
    bateriaExtraible: true,
    autonomia: 90,
    autonomiaMin: 90,
    autonomiaMax: 90,
    motor: "Buje trasero MAHLE 250 W, 40 Nm",
    motorTipo: "buje",
    parNm: 40,
    velocidad: 25,
    pesoKg: 21,
    cambios: "Shimano 7v",
    frenos: "Disco hidráulico",
    suspension: null,
    tallas: ["Única"],
    cargaMaxima: null,
    dimensiones: "163 × 59 × 113 cm; plegada 86,5 × 79,8 × 46 cm",
    nivelEquipamiento: "completo",
    plegable: true,
    carga: false,
    mejorPara: "Plegable de paseo con ruedas de 24\", diseño clásico y fabricación española.",
    idealPara: "Quien busca una plegable cómoda para paseo urbano con ruedas grandes (24\"), guardabarros y porta-bultos incluidos.",
    noEsPara: "Quien busca la plegable más compacta o ligera: con ruedas de 24\" y 21 kg no es la más fácil de subir escaleras.",
    porQue: "Plegable de 24\" con frenos hidráulicos, Shimano 7v, sistema MAHLE SmartBike, batería de 470 Wh y conectores IP67.",
    analisis:
      "Plegable de paseo con ruedas de 24 pulgadas, las más grandes entre las plegables del catálogo, lo que aporta estabilidad y comodidad frente a las habituales de 20\". Motor de buje trasero MAHLE de 250 W con 40 Nm y sensor de velocidad, Shimano de 7 velocidades y frenos de disco hidráulicos. Cuadro de aluminio 6061 T6 plegable en 5 segundos: montada mide 163 × 59 × 113 cm, plegada 86,5 × 79,8 × 46 cm. Pesa 21 kg. Incluye luces LED Spanninga Kendo+ 30 LUX, guardabarros, pata de cabra, porta-bultos compatible con asiento infantil (hasta 27 kg) y anclaje KLICKfix. Conectores IP67 impermeables. Sistema MAHLE SmartBike con app Bluetooth. Fabricada por una empresa de Barcelona.",
    pros: [
      "Ruedas de 24\", las más grandes entre las plegables del catálogo",
      "Equipamiento completo: luces LED 30 LUX, guardabarros, porta-bultos KLICKfix",
      "Frenos de disco hidráulicos y Shimano 7v",
      "Batería de 470 Wh extraíble con autonomía anunciada de hasta 90 km",
    ],
    contras: [
      "21 kg y plegada 86,5 × 79,8 × 46 cm: no es la más compacta para transporte",
      "Sensor de velocidad, no de par: la asistencia no se adapta al esfuerzo del pedaleo",
      "Suspensión rígida, solo amortiguación de los neumáticos balloon",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 1400,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B07PX766T3?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/LEGEND-EBIKES-Velocidades-Bicicletas-Hidr%C3%A1ulicos/dp/B07PX766T3",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b05", "b04"],
    imagen: "/bikes/legend-siena.webp",
    imagenPlaceholder: "Legend Siena plegada en blanco junto a un portal urbano",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: "2026-08-27",
    destacada: true,
  },
  {
    id: "b08",
    slug: "antgooat-speedy-29",
    marca: "Antgooat",
    modelo: "Speedy 29\"",
    tipo: "montana",
    categoriaId: "montana",
    precio: 1299,
    precioAproximado: false,
    bateriaWh: 720,
    bateriaExtraible: true,
    autonomia: 120,
    autonomiaMin: 90,
    autonomiaMax: 120,
    motor: "Buje trasero 250 W sin escobillas, 80 Nm",
    motorTipo: "buje",
    parNm: 80,
    velocidad: 25,
    pesoKg: 31,
    cambios: "7 velocidades",
    frenos: "Disco hidráulicos",
    suspension: "Horquilla delantera",
    tallas: ["Única"],
    cargaMaxima: null,
    dimensiones: null,
    nivelEquipamiento: "completo",
    plegable: false,
    carga: false,
    mejorPara: "720 Wh, 80 Nm de par y frenos hidráulicos en una eMTB de entrada.",
    idealPara: "Ciclistas de 170-195 cm que buscan una eMTB de 29\" con batería grande y extraíble.",
    noEsPara: "Quien busca doble suspensión o motor central: lleva horquilla delantera y motor de buje.",
    porQue: "80 Nm, 720 Wh de batería extraíble, frenos hidráulicos y guardabarros incluidos.",
    analisis:
      "eMTB de 29\" con 80 Nm de par (motor de buje trasero) y 720 Wh de batería extraíble, lo que le da hasta 120 km de autonomía declarada en modo de asistencia baja. Pesa 31 kg. Frenos de disco hidráulicos, 7 velocidades, suspensión delantera, guardabarros y luces LED incluidas. Disponible en gris y verde. Apta para ciclistas de 170-195 cm. La marca es poco conocida.",
    pros: [
      "720 Wh de batería extraíble, la más grande entre las eMTB del catálogo",
      "80 Nm de par, potente para cuestas",
      "Frenos de disco hidráulicos y guardabarros incluidos",
    ],
    contras: [
      "31 kg, de las más pesadas del catálogo",
      "Solo suspensión delantera, sin amortiguador trasero",
      "Marca poco conocida (Antgooat), menos respaldo postventa que marcas establecidas",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 1299,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0DDTGW3KW?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0DDTGW3KW",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: [],
    imagen: "/bikes/antgooat-speedy-29.webp",
    imagenPlaceholder: "Antgooat Speedy 29 en un sendero de montaña",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: "2026-08-27",
    destacada: false,
  },
  {
    id: "b09",
    slug: "nilox-x8-plus",
    marca: "Nilox",
    modelo: "X8 Plus",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 999,
    precioAproximado: false,
    bateriaWh: 468,
    bateriaExtraible: true,
    autonomia: 70,
    autonomiaMin: 70,
    autonomiaMax: 70,
    motor: "250 W sin escobillas",
    motorTipo: null,
    parNm: null,
    velocidad: 25,
    pesoKg: 24,
    cambios: "Shimano 7 velocidades",
    frenos: "Disco mecánico",
    suspension: "Rígida",
    tallas: ["Única"],
    cargaMaxima: 120,
    dimensiones: "166 × 59 × 111 cm",
    nivelEquipamiento: "medio",
    plegable: true,
    carga: false,
    mejorPara: "Quien busca una fat bike plegable de 20\" con batería extraíble y marca europea.",
    idealPara: "Desplazamientos urbanos y caminos sin asfaltar donde los neumáticos FAT de 20\" × 4\" aportan tracción extra.",
    noEsPara: "Quien necesita suspensión: el cuadro es rígido.",
    porQue:
      "Neumáticos FAT de 20\" × 4\", batería extraíble de 468 Wh, cuadro plegable de acero aleado y Shimano 7v.",
    analisis:
      "Fat bike plegable de 20\" × 4\" con motor de 250 W y batería extraíble de 468 Wh (36 V / 13 Ah). Cuadro de acero aleado plegable, frenos de disco mecánico, Shimano 7 velocidades, luces LED delanteras y traseras con función stop, pantalla LCD con 5 modos de asistencia, portaequipajes trasero y protección IP54. Pesa 24 kg según el fabricante (Nilox, marca italiana). Sin suspensión.",
    pros: [
      "Neumáticos FAT de 20\" × 4\" para tracción en caminos",
      "Batería extraíble de 468 Wh y cuadro plegable",
      "Shimano 7 velocidades, luces LED con función stop, pantalla LCD",
    ],
    contras: [
      "Cuadro rígido: sin suspensión delantera ni trasera",
      "Frenos de disco mecánico, no hidráulicos",
      "Par motor no publicado",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 999,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B09STYG3LB?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B09STYG3LB",
        fechaComprobacion: null,
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b04", "b12"],
    imagen: "/bikes/nilox-x8-plus.webp",
    imagenPlaceholder: "Nilox X8 Plus en color vainilla plegada junto a un portaequipajes",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-25",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b10",
    slug: "touroll-j1",
    marca: "Touroll",
    modelo: "J1/J2 ST",
    tipo: "trekking",
    categoriaId: "trekking",
    precio: 699,
    precioAproximado: false,
    bateriaWh: null,
    bateriaExtraible: true,
    autonomia: 100,
    autonomiaMin: 100,
    autonomiaMax: 100,
    motor: "250 W, 45 Nm",
    motorTipo: null,
    parNm: 45,
    velocidad: 25,
    pesoKg: 27,
    cambios: null,
    frenos: "Disco",
    suspension: "Horquilla delantera",
    tallas: ["M-L"],
    cargaMaxima: null,
    dimensiones: null,
    nivelEquipamiento: "basico",
    plegable: false,
    carga: false,
    mejorPara: "Trekking de entrada con 45 Nm de par y frenos de disco.",
    idealPara: "Primer contacto con e-bike trekking/urbana con presupuesto ajustado y batería extraíble.",
    noEsPara: "Quien necesita datos técnicos completos: la ficha del fabricante es muy escueta.",
    porQue: "45 Nm de par, batería extraíble de 15,6 Ah, frenos de disco y autonomía anunciada de 100 km.",
    analisis:
      "Trekking/urbana nueva en Amazon (julio 2026) con motor de 250 W y 45 Nm de par. Batería extraíble de 15,6 Ah (voltaje no especificado en la ficha, por lo que los Wh no se pueden confirmar). Autonomía anunciada de 100 km. Frenos de disco y horquilla delantera con suspensión. La ficha del fabricante es muy escueta: no publica peso, material del cuadro, rueda, marchas ni tipo exacto de motor. Modelo 2026 (J1/J2 ST), cuadro step-through.",
    pros: [
      "45 Nm de par y frenos de disco",
      "Batería extraíble de 15,6 Ah con autonomía anunciada de 100 km",
      "Modelo 2026, nuevo en Amazon",
    ],
    contras: [
      "Ficha muy escueta: no publica peso, marchas, rueda ni Wh de batería",
      "Tipo de motor (buje/central) no especificado",
      "Sin opiniones suficientes para valorar fiabilidad a largo plazo",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 699,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0HCBKYT9C?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/Touroll-Bicicleta-el%C3%A9ctrica-Autonom%C3%ADa-Desmontable/dp/B0HCBKYT9C",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b15"],
    imagen: "/bikes/touroll-j1.webp",
    imagenPlaceholder: "Touroll J1 verde en una ruta de cicloturismo",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: "2026-08-27",
    destacada: false,
  },
  {
    id: "b11",
    slug: "bodywel-t16pro",
    marca: "Bodywel",
    modelo: "T16PRO",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 430,
    precioAproximado: false,
    bateriaWh: 360,
    bateriaExtraible: true,
    autonomia: 45,
    autonomiaMin: 35,
    autonomiaMax: 45,
    motor: "Buje trasero 250 W brushless, 38 Nm",
    motorTipo: "buje",
    parNm: 38,
    velocidad: 25,
    pesoKg: 20.8,
    cambios: null,
    frenos: "Disco mecánico doble",
    suspension: "Horquilla delantera + amortiguador central",
    tallas: [],
    cargaMaxima: 100,
    dimensiones: null,
    nivelEquipamiento: "completo",
    plegable: true,
    carga: false,
    mejorPara: "Última milla urbana y transporte público: ultra-compacta de 14\" y 20,8 kg.",
    idealPara: "Quien necesita una e-bike que se pliegue con manillar incluido. Si vas a subirla al transporte público, pide antes sus medidas plegada.",
    noEsPara: "Quien busca largas distancias: con 360 Wh y rueda de 14\", está pensada para trayectos cortos.",
    porQue: "Batería de 360 Wh, plegado completo con manillar, display de 4,5\" y solo 20,8 kg.",
    analisis:
      "Mini plegable de 14\" con motor de buje trasero de 250 W. Por su tamaño, no esperes una escaladora: está pensada para tramos cortos en llano, no para cuestas con carga. La batería de 360 Wh da una autonomía estimada de 35-45 km según asistencia, suficiente para última milla. Pesa 20,8 kg y pliega manillar además de cuadro, lo que facilita llevarla en metro o autobús. Incluye doble freno de disco mecánico, horquilla delantera con amortiguador central, luces integradas y display LED de 4,5\". Carga máxima de 100 kg según la web de Bodywel; algunas tiendas indican 120. Rango de altura recomendado: 140-185 cm.",
    pros: [
      "Batería extraíble de 360 Wh",
      "20,8 kg con plegado completo incluyendo manillar",
      "Rueda de 14\" y formato mini ideal para última milla y transporte público",
    ],
    contras: [
      "Par motor bajo y rueda de 14\": no está pensada para cuestas ni distancias largas",
      "Autonomía de 35-45 km, la más corta del catálogo",
      "Frenos de disco mecánicos, no hidráulicos",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 430,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0F1MQXYB5?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0F1MQXYB5",
        fechaComprobacion: null,
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b05", "b04"],
    imagen: "/bikes/bodywel-t16pro.webp",
    imagenPlaceholder: "Bodywel T16PRO plegada junto a una parada de metro",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b12",
    slug: "engwe-ep2-boost",
    marca: "ENGWE",
    modelo: "EP-2 BOOST",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 1049,
    precioAproximado: false,
    bateriaWh: 624,
    bateriaExtraible: null,
    autonomia: 120,
    autonomiaMin: 100,
    autonomiaMax: 120,
    motor: "Buje trasero 250 W sin escobillas, 55 Nm",
    motorTipo: "buje",
    parNm: 55,
    velocidad: 25,
    pesoKg: 30,
    cambios: "7 velocidades",
    frenos: "Disco mecánico 180 mm",
    suspension: "Horquilla delantera",
    tallas: ["Única"],
    cargaMaxima: 150,
    dimensiones: null,
    nivelEquipamiento: "completo",
    plegable: true,
    carga: false,
    mejorPara: "Plegable fatbike con sensor de par y 624 Wh: mucha batería para una plegable de 20\".",
    idealPara: "Quien quiere una plegable robusta con neumáticos anchos 20×4.0\" para ciudad y caminos.",
    noEsPara: "Quien busca la plegable más ligera: con 30 kg es más pesada que una plegable urbana estándar.",
    porQue: "Sensor de par (no de velocidad), 624 Wh de batería, neumáticos fat de 20×4.0\" y plegable.",
    analisis:
      "La EP-2 BOOST es una plegable fatbike de 20×4.0\" con sensor de par — algo poco habitual en plegables. Con 624 Wh de batería y 55 Nm de par, ofrece más autonomía y potencia que la mayoría de plegables del catálogo, a cambio de más peso (30 kg). Frenos de disco mecánicos de 180 mm, cuadro de aluminio 6061 y 7 velocidades. Sin acelerador, pero con botón boost para asistencia extra puntual.",
    pros: [
      "Sensor de par, poco habitual en plegables",
      "624 Wh de batería, hasta 120 km de autonomía declarada",
      "Neumáticos fat 20×4.0\" para estabilidad en distintos terrenos",
    ],
    contras: [
      "30 kg, pesada para una plegable (difícil de subir escaleras)",
      "Frenos de disco mecánicos, no hidráulicos",
      "Cambios genéricos de 7 velocidades, sin marca Shimano confirmada",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 1049,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0FJLDH3H9?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0FJLDH3H9",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b04"],
    imagen: "/bikes/engwe-ep2-boost.webp",
    imagenPlaceholder: "ENGWE EP-2 BOOST plegada junto al maletero de un coche",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: "2026-08-27",
    destacada: false,
  },
  {
    id: "b13",
    slug: "fafrees-ff20-cuv",
    marca: "Fafrees",
    modelo: "FF20 CUV",
    tipo: "cargo",
    categoriaId: "cargo",
    precio: 1800,
    precioAproximado: false,
    bateriaWh: 1152,
    bateriaExtraible: true,
    autonomia: 140,
    autonomiaMin: 100,
    autonomiaMax: 140,
    motor: "Buje trasero 250 W, 75 Nm",
    motorTipo: "buje",
    parNm: 75,
    velocidad: 25,
    pesoKg: 38,
    cambios: "Shimano 7v",
    frenos: "Disco hidráulicos",
    suspension: "Horquilla delantera 60 mm + amortiguador trasero 15 mm",
    tallas: ["Única"],
    cargaMaxima: 200,
    dimensiones: "190 × 67 × 120 cm (desplegada), 190 × 50 × 85 cm (manillar plegado)",
    nivelEquipamiento: "completo",
    plegable: false,
    carga: true,
    mejorPara: "Cargo compacta de dos ruedas con sensor de par, doble suspensión y IPX5.",
    idealPara: "Quien quiere una cargo manejable con neumáticos anchos, cesta delantera y asiento trasero para niños.",
    noEsPara: "Quien necesita un motor central: lleva motor de buje trasero.",
    porQue: "Doble batería de 1.152 Wh totales, 75 Nm de par, doble suspensión, Shimano 7v y manillar plegable.",
    analisis:
      "Cargo longtail familiar con doble batería (576 Wh × 2 = 1.152 Wh totales), neumáticos fat de 20×3.0\", doble suspensión (horquilla 60 mm + amortiguador trasero 15 mm) y sensor de par. Incluye cesta delantera (36×32×16 cm) y asiento trasero para niños (72,5×42,5×21 cm). Frenos de disco hidráulicos, Shimano 7v, IPX5 y carga máxima de 200 kg. Apta para ciclistas de 160-200 cm. Con 38 kg es pesada, pero coherente con su propósito de carga familiar.",
    pros: [
      "Doble batería de 1.152 Wh totales (576 × 2), la mayor capacidad del catálogo",
      "Sensor de par, doble suspensión y frenos hidráulicos",
      "Asiento trasero para niños y cesta delantera incluidos",
    ],
    contras: [
      "Motor de buje trasero (75 Nm), no central",
      "38 kg, pesada para maniobrar sin asistencia",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 1800,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0FP1DZRGF?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0FP1DZRGF",
        fechaComprobacion: "2026-08-27",
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b14"],
    imagen: "/bikes/fafrees-ff20-cuv.webp",
    imagenPlaceholder: "Fafrees FF20 CUV con neumáticos anchos en una calle residencial",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: "2026-08-27",
    destacada: false,
  },
  {
    id: "b14",
    slug: "fafrees-f20-mate",
    marca: "Fafrees",
    modelo: "F20 Mate",
    tipo: "plegable",
    categoriaId: "plegables",
    precio: 2399,
    precioAproximado: false,
    bateriaWh: 874,
    bateriaExtraible: true,
    autonomia: 90,
    autonomiaMin: 65,
    autonomiaMax: 115,
    motor: "Buje trasero con diferencial, 65 Nm",
    motorTipo: "buje",
    parNm: 65,
    velocidad: 25,
    pesoKg: 40,
    cambios: "1 velocidad",
    frenos: "Disco hidráulicos 180 mm + freno de estacionamiento (triple)",
    suspension: "Horquilla delantera + amortiguador trasero (doble suspensión)",
    tallas: ["Única"],
    cargaMaxima: 180,
    dimensiones: "174 × 74 × 116 cm",
    nivelEquipamiento: "completo",
    plegable: true,
    carga: true,
    esTriciclo: true,
    mejorPara: "Quien necesita la máxima estabilidad de un triciclo, no una bicicleta de dos ruedas.",
    idealPara: "Carga y estabilidad por encima de la ligereza: no hay que hacer equilibrio para mantenerla en pie.",
    noEsPara: "Quien busca una bicicleta de dos ruedas: esta es un triciclo, con las limitaciones de espacio y giro que eso implica.",
    porQue: "Triciclo plegable con diferencial trasero, 874 Wh de batería extraíble, freno de estacionamiento y 180 kg de carga máxima.",
    analisis:
      "Es un TRICICLO de 3 ruedas, no una bicicleta de 2 — lo indicamos explícitamente porque cambia por completo cómo se conduce, se aparca y se transporta frente al resto del catálogo. Motor de buje trasero con diferencial de velocidad (las ruedas traseras giran de forma independiente), 65 Nm de par, batería extraíble de 874 Wh (48 V / 18,2 Ah) con autonomía declarada de 65-115 km. Doble suspensión, frenos de disco hidráulicos de 180 mm con sistema de frenado triple y freno de estacionamiento. Neumáticos FAT de 20\" × 3\", cuadro de aluminio plegable. Incluye cesta, guardabarros, intermitentes, luces de advertencia, espejo retrovisor y claxon electrónico. Pantalla LCD a color con 5 niveles de asistencia. Pesa 40 kg y admite hasta 180 kg de carga.",
    pros: [
      "Estabilidad de triciclo con diferencial trasero: no requiere equilibrio",
      "Freno de estacionamiento y sistema de frenado triple hidráulico",
      "874 Wh de batería extraíble con autonomía de 65-115 km",
    ],
    contras: [
      "Es un triciclo, no una bicicleta de dos ruedas — ocupa más espacio y gira de forma distinta",
      "40 kg, el más pesado del catálogo",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 2399,
        disponibilidad: "disponible",
        affiliateUrl: "https://www.amazon.es/dp/B0CT3DKT5G?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/dp/B0CT3DKT5G",
        fechaComprobacion: null,
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b13"],
    imagen: "/bikes/fafrees-f20-mate.webp",
    imagenPlaceholder: "Fafrees F20 Mate, triciclo eléctrico plegable azul, aparcado en una acera",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-25",
    fechaPrecioComprobado: null,
    destacada: false,
  },
  {
    id: "b15",
    slug: "fischer-viator-42i",
    marca: "Fischer",
    modelo: "Viator 4.2i",
    tipo: "trekking",
    categoriaId: "trekking",
    precio: 1400,
    precioAproximado: true,
    bateriaWh: 522,
    bateriaExtraible: true,
    autonomia: 120,
    autonomiaMin: 120,
    autonomiaMax: 120,
    motor: "Central Bafang M400, 80 Nm",
    motorTipo: "central",
    parNm: 80,
    velocidad: 25,
    pesoKg: 30,
    cambios: "Shimano 1x9",
    frenos: "Disco hidráulico Shimano",
    suspension: "Horquilla delantera SR Suntour NEX E25 75 mm, tija de sillín con muelle",
    tallas: [],
    cargaMaxima: 150,
    dimensiones: "188 × 26 × 126 cm",
    nivelEquipamiento: "medio",
    plegable: false,
    carga: false,
    mejorPara: "Par motor alto (80 Nm) y buena autonomía en formato trekking con motor central Bafang M400.",
    idealPara: "Quien prioriza par motor alto y transmisión Shimano de 9 velocidades para rutas largas y cuestas.",
    noEsPara: "Quien busca una e-bike ligera: con 30 kg es de las más pesadas del catálogo.",
    porQue: "Motor central Bafang M400 de 80 Nm y 522 Wh de batería con autonomía anunciada de 120 km, con display Bafang LCD y puerto USB.",
    analisis:
      "Trekking alemana con motor central Bafang M400 de 80 Nm — empatada con la Antgooat Speedy 29 como el par más alto del catálogo fuera de las cargo — y autonomía anunciada de 120 km con batería extraíble de 522 Wh. Cambio Shimano de 1×9 velocidades y frenos de disco hidráulicos Shimano. Horquilla SR Suntour NEX E25 de 75 mm y tija de sillín con muelle. Display Bafang LCD 1050 con CAN Bus y puerto USB para cargar dispositivos. Pesa 30 kg y admite hasta 150 kg de carga. Dimensiones: 188 × 26 × 126 cm.",
    pros: [
      "Motor central Bafang M400 de 80 Nm confirmado por el fabricante",
      "Autonomía anunciada de 120 km con batería extraíble de 522 Wh",
      "Shimano 1×9 velocidades y frenos de disco hidráulicos Shimano",
    ],
    contras: [
      "30 kg, de las más pesadas del catálogo",
    ],
    ofertas: [
      {
        merchantId: "amazon",
        precio: 1400,
        disponibilidad: "agotado",
        affiliateUrl: "https://www.amazon.es/dp/B0C1K9HVZ7?tag=ebikeguide-21",
        urlProducto: "https://www.amazon.es/Fischer-Bicicleta-el%C3%A9ctrica-Trekking-50cm-522Wh/dp/B0C1K9HVZ7",
        fechaComprobacion: null,
        envio: null,
        comision: null,
      },
    ],
    alternativas: ["b10"],
    imagen: "/bikes/fischer-viator-42i.webp",
    imagenPlaceholder: "Fischer Viator 4.2i con alforjas en una ruta de trekking",
    galeria: null,
    medidasPropias: null,
    fechaActualizacion: "2026-08-27",
    fechaPrecioComprobado: null,
    destacada: false,
  },
];

const METRICAS: MetricasBike[] = BIKES_RAW.map((b) => ({
  autonomiaKm: b.autonomiaMin !== null && b.autonomiaMax !== null ? (b.autonomiaMin + b.autonomiaMax) / 2 : null,
  parNm: b.parNm,
  pesoKg: b.pesoKg,
  precio: b.precio,
}));

const SUBS_CATALOGO = calcularSubsTier(METRICAS);

const BIKES: Bike[] = BIKES_RAW.map((b, i) => {
  const pesos = PESOS_POR_TIPO[b.tipo] ?? PESOS_POR_TIPO.urbana;
  return {
    ...b,
    subs: SUBS_CATALOGO[i],
    puntuacion: computeWeightedScore(SUBS_CATALOGO[i], pesos),
    perfil: PERFIL_POR_TIPO[b.tipo],
    usosRecomendados: USOS_POR_TIPO[b.tipo],
  };
});

const CATEGORIAS_BASE: Omit<Categoria, "modelosCount">[] = [
  {
    id: "urbanas",
    slug: "urbanas",
    nombre: "Urbanas",
    nombreCompleto: "Bicicletas eléctricas urbanas",
    claim: "Para el día a día en ciudad",
    imagen: "/bikes/colorway-bk15.webp",
    imagenPlaceholder: "Ciclista urbano en e-bike cruzando un carril bici en la ciudad",
  },
  {
    id: "plegables",
    slug: "plegables",
    nombre: "Plegables",
    nombreCompleto: "Bicicletas eléctricas plegables",
    claim: "Se pliegan, caben en cualquier sitio",
    imagen: "/bikes/bodywel-t16pro.webp",
    imagenPlaceholder: "E-bike plegable apoyada junto a una mochila en un andén de tren",
  },
  {
    id: "montana",
    slug: "montana",
    nombre: "Montaña",
    nombreCompleto: "Bicicletas eléctricas de montaña",
    claim: "Motor y suspensión para el barro",
    imagen: "/bikes/antgooat-speedy-29.webp",
    imagenPlaceholder: "E-bike de montaña subiendo un sendero forestal con suspensión activa",
  },
  {
    id: "trekking",
    slug: "trekking",
    nombre: "Trekking",
    nombreCompleto: "Bicicletas eléctricas de trekking",
    claim: "Rutas largas con equipaje",
    imagen: "/bikes/fischer-viator-42i.webp",
    imagenPlaceholder: "E-bike de trekking con alforjas en una ruta de gravilla",
  },
  {
    id: "cargo",
    slug: "cargo",
    nombre: "Cargo",
    nombreCompleto: "Bicicletas eléctricas de carga",
    claim: "Lleva niños o la compra sin sudar",
    imagen: "/bikes/fafrees-ff20-cuv.webp",
    imagenPlaceholder: "E-bike de carga con caja delantera transportando a dos niños",
  },
];

const CATEGORIAS: Categoria[] = CATEGORIAS_BASE.map((c) => ({
  ...c,
  modelosCount: BIKES.filter((b) => b.categoriaId === c.id).length,
}));

export const EBG_DATA = {
  meta: {
    /**
     * El catálogo ya no es una demo de datos inventados: las 14 bicis son productos reales
     * investigados por búsqueda web (marca/modelo real, disponibles en amazon.es). Pero
     * tampoco es un catálogo "en producción" al uso: no hay pruebas propias
     * (`pruebasPropias: false`), los precios son orientativos (ver `precioAproximado` en cada
     * bici) y no hay afiliación activa todavía (`ofertas[].affiliateUrl` sigue en `null`). Por
     * eso `demo` pasa a `false` pero se añade `estadoCatalogo`/`mensajeEstado` para reflejar
     * este estado intermedio con honestidad en vez de mostrar "DEMO" (ya no es cierto) o
     * callarlo (tampoco sería cierto decir que está verificado al 100%).
     */
    demo: false,
    estadoCatalogo: "verificacion" as const,
    mensajeEstado:
      "Catálogo en verificación · productos reales, precios orientativos, sin afiliación activa todavía",
    nombre: "eBikeGuide",
    dominio: "https://ebikeguide.es",
    metodologiaUrl: "/metodologia/",
    pruebasPropias: false,
    evidenciaPorDefecto: "especificaciones",
    pesosPorTipo: PESOS_POR_TIPO,
  },

  merchants: [
    { id: "amazon", nombre: "Amazon", tipo: "marketplace", tipoEnlace: "afiliado" },
    { id: "especializada", nombre: "Tienda especializada", tipo: "retail", tipoEnlace: "afiliado" },
    { id: "fabricante", nombre: "Fabricante", tipo: "directo", tipoEnlace: "directo" },
  ] as Merchant[],

  navLinks: [
    { label: "Inicio", href: "/" },
    { label: "Bicicletas eléctricas", href: "/bicicletas-electricas/" },
    { label: "Comparador", href: "/comparador/" },
    { label: "Calculadoras", href: "/calculadoras/" },
    { label: "Guías", href: "/guias/" },
  ] as NavLink[],

  categorias: CATEGORIAS,

  bikes: BIKES,

  guias: [
    {
      id: "guia-motores-bosch-shimano-yamaha",
      slug: "bosch-vs-shimano-vs-yamaha-que-motor-elegir",
      categoria: "Comparativas",
      titulo: "Bosch vs Shimano vs Yamaha: qué motor de bicicleta eléctrica elegir en 2026",
      tituloSeo: "Bosch vs Shimano vs Yamaha: qué motor elegir (2026)",
      resumen:
        "Comparamos el par máximo y el peso de diez motores de las tres marcas, según sus fichas oficiales, y para qué uso sirve cada uno.",
      imagen: "/guias/bosch-vs-shimano-vs-yamaha-que-motor-elegir.webp",
      imagenPlaceholder: "Primer plano de tres motores de e-bike distintos montados en cuadro",
      cuerpo: [
        "Elige por el modelo de motor, no por la marca: Bosch, Shimano y Yamaha tienen motores suaves para ciudad y otros de 85 Nm o más para montaña. El par más alto es el de Bosch, con hasta 120 Nm en su Performance Line CX.",
        { h2: "Diez motores comparados" },
        {
          tabla: {
            cabecera: ["Motor", "Par máximo", "Peso"],
            filas: [
              ["Bosch Performance Line CX", "120 Nm", "2,8 kg"],
              ["Bosch Performance Line", "75 Nm", "2,8 kg"],
              ["Bosch Active Line Plus", "60 Nm", "2,7 kg"],
              ["Bosch Performance Line SX", "60 Nm", "2 kg"],
              ["Shimano EP801", "85 Nm", "2,7 kg"],
              ["Shimano EP6 (EP600)", "85 Nm", "3 kg"],
              ["Shimano E6100", "60 Nm", "2,8 kg"],
              ["Shimano E5000", "40 Nm", "2,4 kg"],
              ["Yamaha PW-X3", "85 Nm", "2,75 kg"],
              ["Yamaha PWseries S2", "75 Nm", "2,85 kg"],
            ],
          },
        },
        "Los diez son motores centrales, y sus cifras son las que publica cada marca, redondeadas. No recoge toda su gama. Comprueba la generación exacta: Bosch mantiene el nombre aunque cambie el motor, y la versión anterior del Performance Line CX se quedaba en 85 Nm.",
        { h2: "Cuál te conviene según el uso" },
        {
          lista: [
            "Ciudad y paseos llanos: entre 40 y 60 Nm es suficiente. Mira el Bosch Active Line Plus o los Shimano E5000 y E6100.",
            "Trayectos diarios con cuestas, alforjas o rutas: alrededor de 75 Nm, como el Bosch Performance Line o el Yamaha PWseries S2.",
            "Montaña: 85 Nm o más. Aquí están el Shimano EP801, el EP6, el Yamaha PW-X3 y el Bosch Performance Line CX.",
            "Bici ligera: el Bosch Performance Line SX pesa unos 2 kg y es el más ligero de la tabla.",
          ],
        },
        { h2: "Más par no siempre es mejor" },
        "Bosch advierte de que rendir más también supone más desgaste y menos autonomía, y de que el fabricante de la bici puede limitar el par. Dos bicis con el mismo motor pueden responder distinto.",
        { h2: "Lo que las fichas no te dicen: ruido y autonomía" },
        "Bosch y Yamaha presentan motores silenciosos, pero no hemos encontrado mediciones de ruido que permitan comparar las tres marcas. La autonomía tampoco depende solo del motor: cuentan la batería, tu peso, el terreno y el nivel de ayuda. Para eso, pruébala en una tienda y fíjate en los Wh de la batería.",
        { h2: "¿Y las bicis de nuestro catálogo?" },
        "Ninguna de las 14 indica en su ficha que lleve un motor de estas tres marcas. Solo dos tienen motor central: la Fischer Viator 4.2i, con un Bafang de 80 Nm, y la ONESPORT OT07, de 65 Nm. Si dudas entre motor central y de buje, lo explicamos en otra guía.",
        "No hemos probado estos motores. Datos consultados el 27 de diciembre de 2026.",
      ],
      fuentes: [
        { titulo: "Bosch: Performance Line CX (en inglés)", url: "https://www.bosch-ebike.com/en/products/performance-line-cx" },
        { titulo: "Bosch: Performance Line (en inglés)", url: "https://www.bosch-ebike.com/en/products/performance-line" },
        { titulo: "Bosch: Active Line Plus (en inglés)", url: "https://www.bosch-ebike.com/en/products/active-line-plus" },
        { titulo: "Bosch: Performance Line SX (en inglés)", url: "https://www.bosch-ebike.com/en/products/performance-line-sx" },
        { titulo: "Shimano: EP801 (en inglés)", url: "https://bike.shimano.com/en-NA/products/components/pdp.P-DU-EP801.html" },
        { titulo: "Shimano: EP6 (en inglés)", url: "https://bike.shimano.com/en-US/product/component/ep6-ep600/DU-EP600.html" },
        { titulo: "Shimano: E6100 (en inglés)", url: "https://bike.shimano.com/en-US/product/component/city---trekking-e-bike-e6100-series/DU-E6100.html" },
        { titulo: "Shimano: E5000 (en inglés)", url: "https://bike.shimano.com/en-US/product/component/abs1/DU-E5000.html" },
        { titulo: "Yamaha: PW-X3 (en inglés)", url: "https://global.yamaha-motor.com/business/e-bike-systems/products36/pw-x3/spec.html" },
        { titulo: "Yamaha: PWseries S2 (en inglés)", url: "https://global.yamaha-motor.com/business/e-bike-systems/products36/pw-s2/spec.html" },
      ],
      productos: ["b15", "b03"],
      relacionados: ["guia-motor-central-buje", "guia-autonomia-necesaria"],
      fechaPublicacion: "2026-07-14",
      fechaActualizacion: "2026-12-27",
      destacada: true,
    },
    {
      id: "guia-autonomia-necesaria",
      slug: "como-elegir-la-autonomia-que-necesitas",
      categoria: "Guía de compra",
      titulo: "Cómo elegir la autonomía que necesitas en tu bicicleta eléctrica",
      tituloSeo: "Cómo elegir la autonomía de tu bicicleta eléctrica",
      resumen:
        "La autonomía anunciada casi nunca coincide con la real. Te explicamos qué factores la reducen y cuántos Wh necesitas según tu ruta.",
      imagen: "/guias/como-elegir-la-autonomia-que-necesitas.webp",
      imagenPlaceholder: "Indicador de batería de una e-bike mostrado en un display central",
      cuerpo: [
        "La cifra de autonomía de una ficha técnica suele venir del test más favorable posible: asistencia mínima, terreno llano, ciclista ligero. En condiciones reales —asistencia alta, cuestas, más peso— es habitual perder entre un 30 % y un 50 % de esa cifra.",
        "Lo que de verdad determina cuántos km vas a hacer es la relación entre los Wh de la batería y el consumo medio de tu ruta en Wh/km. Nuestra calculadora de autonomía usa un modelo simplificado (8,5 Wh/km base, ajustado por peso, terreno y nivel de asistencia) para dar un rango realista en vez de una única cifra optimista.",
        "Como referencia de este catálogo: la ENGWE EP-2 BOOST declara hasta 120 km con 624 Wh; la HITWAY BK6SL1 declara entre 70 y 150 km con 562 Wh. La diferencia no es solo de batería — el nivel de asistencia usado cambia drásticamente el consumo real.",
        "Regla práctica: calcula tu trayecto habitual en km, multiplícalo por dos si sueles ir en asistencia alta o hay cuestas, y busca una bici cuya autonomía mínima cubra ese número sin apurar la batería por debajo del 20 % de forma sistemática.",
      ],
      productos: ["b12", "b04"],
      relacionados: ["guia-cuidado-bateria", "guia-motor-central-buje", "guia-plegable-tren"],
      fechaPublicacion: "2026-06-02",
    },
    {
      id: "guia-cuidado-bateria",
      slug: "cuidados-basicos-bateria-e-bike",
      categoria: "Mantenimiento",
      titulo: "Cuidados básicos de la batería de tu bicicleta eléctrica para que dure más",
      tituloSeo: "Cómo cuidar la batería de tu bicicleta eléctrica",
      resumen:
        "Temperatura, ciclos de carga y almacenamiento en invierno: los hábitos que más alargan la vida útil de una batería de litio.",
      imagen: "/guias/cuidados-basicos-bateria-e-bike.webp",
      imagenPlaceholder: "Batería extraíble de e-bike cargándose sobre una mesa de taller",
      cuerpo: [
        "Las baterías de e-bike son de ion-litio y se degradan por ciclos de carga y por temperatura, no solo por el paso del tiempo. Cargar entre el 20 % y el 80 % en el día a día, en vez de siempre a 100 %, reduce el estrés químico y alarga la vida útil.",
        "El calor es el enemigo principal: no dejes la batería cargando al sol ni la guardes en el maletero de un coche en verano. El frío intenso reduce la autonomía de forma temporal pero no daña la batería igual que el calor.",
        "Para almacenamiento largo (más de unas semanas sin usar la bici), deja la batería en torno al 50-60 % de carga y en un sitio fresco y seco, no completamente vacía ni completamente llena.",
        "Una batería extraíble, como la de la ADO Air20 Pro, la ENGWE P275 SE o la Fischer Viator 4.2i, facilita este cuidado porque puedes guardarla en casa en vez de dejar la bici entera a la intemperie con la batería puesta.",
      ],
      productos: ["b05", "b02", "b15"],
      relacionados: ["guia-autonomia-necesaria", "guia-plegable-tren"],
      fechaPublicacion: "2026-05-18",
    },
    {
      id: "guia-normativa-espana",
      slug: "normativa-e-bikes-espana",
      categoria: "Normativa",
      titulo: "Normativa de bicicletas eléctricas en España (2026): casco, seguro y matrícula",
      tituloSeo: "Normativa de bicicletas eléctricas en España (2026)",
      resumen:
        "Casco, seguro, matrícula y edad mínima para bicicleta eléctrica (EPAC), S-pedelec y patinete, con los cambios de 2026 y enlaces al BOE.",
      imagen: "/guias/normativa-e-bikes-espana.webp",
      imagenPlaceholder: "Señal de tráfico de carril bici junto a una e-bike aparcada",
      cuerpo: [
        "Una bicicleta eléctrica de pedaleo asistido (EPAC, hasta 250 W y 25 km/h) no necesita matrícula, seguro obligatorio ni carné en España. El casco sí es obligatorio desde el 1 de octubre de 2026 en vías interurbanas para todo el mundo, y en cualquier vía para los menores de 16 años y para quienes trabajan en bici.",
        { h2: "EPAC, S-pedelec y patinete: qué exige la ley a cada uno" },
        {
          tabla: {
            cabecera: ["", "Bicicleta eléctrica (EPAC)", "S-pedelec (hasta 45 km/h)", "Patinete eléctrico (VMP)"],
            filas: [
              ["Qué es", "Ciclo con pedales y motor de hasta 250 W que deja de ayudar antes de los 25 km/h o si dejas de pedalear", "Ciclomotor", "Vehículo de una plaza movido solo por motor eléctrico, de 6 a 25 km/h"],
              ["Casco", "Obligatorio en vías interurbanas; en cualquier vía si tienes menos de 16 años o trabajas en bici", "Obligatorio y homologado en cualquier vía", "Obligatorio"],
              ["Seguro", "No obligatorio", "Obligatorio", "Obligatorio para los vehículos personales ligeros"],
              ["Matrícula", "No", "Sí", "No lleva matrícula, pero sí inscripción en la DGT y etiqueta identificativa"],
              ["Carné", "No", "Permiso AM o superior", "No"],
              ["Edad mínima", "Sin edad mínima general", "15 años (permiso AM)", "15 años"],
              ["Carril bici", "Sí", "Solo si la señalización lo autoriza", "En ciudad, según la ordenanza municipal; fuera de ella, solo por vías ciclistas o vías sin tráfico a motor"],
            ],
          },
        },
        { h2: "Cuándo es obligatorio el casco en bicicleta eléctrica" },
        "El Real Decreto 518/2026 cambió el artículo 118 del Reglamento General de Circulación. Desde el 1 de octubre de 2026, el conductor y los ocupantes de una bicicleta deben llevar casco homologado o certificado, bien abrochado, en estos casos:",
        {
          lista: [
            "En vías interurbanas, tengas la edad que tengas. Ya no valen las excepciones anteriores, que el real decreto suprime.",
            "En todo tipo de vías, también en ciudad, si tienes menos de 16 años.",
            "En vías urbanas y travesías, si usas la bicicleta para trabajar, por ejemplo como repartidor.",
          ],
        },
        "Si tienes 16 años o más y circulas por ciudad sin que sea tu trabajo, el casco no es obligatorio. Lo recomendamos igualmente.",
        { h2: "Seguro y matrícula: por qué una EPAC no los necesita" },
        "La Ley 5/2025 creó un seguro obligatorio para los vehículos personales ligeros, como la mayoría de patinetes, pero excluye de forma expresa a las bicicletas de pedaleo asistido de hasta 250 W y 25 km/h. El Real Decreto 52/2026, en vigor desde el 30 de enero de 2026, creó el registro de esos vehículos en la DGT y también deja fuera a las EPAC.",
        "Es decir: el seguro y el registro de los patinetes son de enero de 2026, no de octubre, y no afectan a tu bicicleta eléctrica. Aun así, un seguro de responsabilidad civil voluntario puede cubrir los daños que causes a otras personas.",
        { h2: "¿Afecta a tu bicicleta el límite del 22 de enero de 2027?" },
        "No, si es una EPAC. Ese día acaba el plazo para circular con patinetes y otros vehículos de movilidad personal (VMP) sin certificado. El Reglamento General de Vehículos excluye de los VMP a los ciclos de pedales con pedaleo asistido, así que tu bici no necesita certificado de circulación.",
        "Fíjate en cómo funciona, no en cómo la llama la tienda. Si se mueve solo con el motor, sin pedalear, no es una EPAC. Y si tampoco es un VMP, por ejemplo porque lleva sillín y no tiene autoequilibrado, pide al vendedor la documentación que acredite qué vehículo es antes de comprarla.",
        { h2: "Cuándo una bicicleta eléctrica deja de ser una bicicleta" },
        "Si el motor supera los 250 W, sigue ayudando por encima de 25 km/h o mueve la bici sin que pedalees, no cumple la definición legal de EPAC. Las que asisten hasta 45 km/h (S-pedelec) son ciclomotores: necesitan matrícula, seguro, permiso AM y casco de moto homologado. Además, como cualquier ciclomotor, exigen calzado cerrado en todo tipo de vías y guantes en las interurbanas.",
        "Todas las bicis de dos ruedas de este catálogo se anuncian con asistencia limitada a 25 km/h. El triciclo Fafrees F20 Mate también, y la definición legal habla de ciclos, no solo de dos ruedas; aun así, comprueba la potencia nominal en su documentación antes de circular con él.",
        { h2: "Qué más cambió para las bicicletas en octubre de 2026" },
        {
          lista: [
            "En ciudad circularás preferentemente por el centro del carril. Los vehículos a motor que vayan detrás deben dejar al menos 5 metros.",
            "Si hay carril bici, su uso es preferente, y solo es obligatorio cuando lo indica la señal R-407a.",
            "Por la acera no se puede circular. Los ayuntamientos pueden permitirlo a niños de hasta 12 años que vayan con un adulto a pie.",
            "Para llevar a un niño en una bici de una plaza debes ser mayor de edad. El niño puede pesar hasta 22 kg y debe ir en un asiento adicional homologado.",
            "De noche o con poca visibilidad, en vías interurbanas necesitas al menos un elemento luminoso o reflectante visible a 150 metros.",
          ],
        },
        { h2: "Patinete eléctrico: en qué se diferencia" },
        "El patinete no es una bicicleta para la ley, sino un vehículo de movilidad personal. Desde el 1 de octubre de 2026 hay que tener 15 años para conducirlo y llevar casco. También debe tener certificado de circulación, estar inscrito en la DGT y llevar etiqueta identificativa. Los que no están certificados y se vendieron antes del 22 de enero de 2024 pueden circular hasta el 22 de enero de 2027, pero también deben inscribirse.",
        "Esta guía resume la norma estatal y no es asesoramiento legal. Tu ayuntamiento puede añadir reglas sobre aparcamiento, zonas peatonales o aceras-bici, así que consulta su ordenanza.",
      ],
      fuentes: [
        { titulo: "Real Decreto 518/2026: casco, circulación en bicicleta y patinete (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889" },
        { titulo: "Reglamento General de Circulación, texto consolidado (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514" },
        { titulo: "Reglamento General de Vehículos: definición de EPAC, ciclomotor y VMP (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826" },
        { titulo: "Ley 5/2025: seguro obligatorio de vehículos personales ligeros (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-15424" },
        { titulo: "Real Decreto 52/2026: registro de vehículos personales ligeros (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-2140" },
        { titulo: "Reglamento General de Conductores: permiso AM (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481" },
      ],
      productos: ["b01", "b02"],
      relacionados: ["guia-ayudas-compra", "guia-plegable-tren"],
      fechaPublicacion: "2026-04-09",
      fechaActualizacion: "2026-12-28",
    },
    {
      id: "guia-plegable-tren",
      slug: "bicicleta-electrica-plegable-en-el-tren",
      categoria: "Guía de compra",
      titulo: "Bicicleta eléctrica plegable en el tren: medidas y normas de Renfe",
      tituloSeo: "Bicicleta eléctrica plegable en el tren: normas de Renfe",
      resumen:
        "Renfe admite plegables cuyas medidas sumen 180 cm como máximo. Comprobamos qué modelos del catálogo cumplen y qué opciones quedan si no.",
      imagen: "/bikes/ado-air20-pro.webp",
      imagenPlaceholder: "Bicicleta eléctrica plegable en un andén, junto a un tren",
      cuerpo: [
        "En Renfe, una bicicleta plegable viaja como equipaje de mano si va completamente plegada y su alto, largo y ancho suman 180 cm como máximo. La página de Renfe no dice nada de las bicicletas eléctricas, así que confírmalo con ellos antes de comprar una pensando en el tren.",
        { h2: "Qué pide Renfe según el tren" },
        {
          tabla: {
            cabecera: ["", "Plegada", "Desmontada", "Entera"],
            filas: [
              ["Medida máxima", "180 cm sumando alto, largo y ancho", "140 × 90 × 40 cm", "200 cm de largo"],
              ["Funda", "Opcional", "Obligatoria", "No se pide"],
              ["Cercanías y Regional sin reserva", "Gratis", "Gratis", "Gratis"],
              ["Regional con reserva y Avant", "Gratis", "Gratis", "Con extra de bicicleta, sin coste"],
              ["AVE, Euromed e Intercity", "Gratis", "Con extra de bicicleta, sin coste", "No permitida"],
              ["Avlo", "Con extra de equipaje, de pago", "Con extra de equipaje, de pago", "No permitida"],
            ],
          },
        },
        "En Rodalies de Catalunya las condiciones las fija la Generalitat, no Renfe.",
        { h2: "¿Cumplen las plegables de nuestro catálogo?" },
        "Solo dos publican sus medidas una vez plegadas, y ninguna de las dos baja de 180 cm:",
        {
          tabla: {
            cabecera: ["Modelo", "Medidas plegada", "Suma", "¿Cumple los 180 cm?"],
            filas: [
              ["ADO Air20 Pro", "85 × 48 × 67 cm", "200 cm", "No"],
              ["LEGEND EBIKES Siena", "86,5 × 79,8 × 46 cm", "212,3 cm", "No"],
            ],
          },
        },
        "Tampoco entran en la funda de 140 × 90 × 40 cm, porque su lado más estrecho mide 48 y 46 cm. Con esas cifras, no cumplen las medidas que Renfe publica para AVE, Euromed, Intercity y Avlo.",
        "La HITWAY BK6SL1, la Nilox X8 Plus, la Bodywel T16PRO y la ENGWE EP-2 BOOST no publican sus medidas plegadas. Pídeselas al vendedor y suma los tres lados antes de comprar.",
        { h2: "Qué opciones te quedan" },
        {
          lista: [
            "Cercanías y Regional sin reserva: admiten la bici entera, sin plegar, si no pasa de 200 cm de largo. Es gratis y no hace falta reservar.",
            "Regional con reserva y Avant: puedes llevarla entera si añades el extra de bicicleta al billete. En Avant depende de las plazas libres.",
            "Triciclos: Renfe no los admite. Eso deja fuera a la Fafrees F20 Mate, aunque se pliegue.",
          ],
        },
        "En hora punta puede no quedar sitio, y Renfe prohíbe usar los enchufes del tren para cargar vehículos eléctricos.",
        { h2: "No la confundas con un patinete" },
        "Desde el 7 de septiembre de 2026 Renfe vuelve a admitir patinetes y otros vehículos de movilidad personal con batería, con límites de 120 × 50 × 55 cm y seguro obligatorio. Una bicicleta eléctrica de pedaleo asistido no es un vehículo de movilidad personal, así que no des por hecho que esas reglas te sirven.",
        "Metro y autobuses tienen normas propias en cada ciudad, y aquí no las hemos revisado. Los datos de Renfe son los publicados el 27 de diciembre de 2026.",
      ],
      fuentes: [
        { titulo: "Renfe: lleva tu bicicleta o patinete en el tren", url: "https://www.renfe.com/es/es/viajar/informacion-util/equipajes/bicicletas-y-patinetes" },
        { titulo: "Renfe: equipajes especiales", url: "https://www.renfe.com/es/es/viajar/informacion-util/equipajes/equipajes-especiales" },
      ],
      productos: ["b05", "b06"],
      relacionados: ["mejores-ebikes-plegables-maletero-2026", "guia-normativa-espana", "guia-autonomia-necesaria"],
      fechaPublicacion: "2026-12-27",
    },
    {
      id: "guia-motor-central-buje",
      slug: "motor-central-o-de-buje",
      categoria: "Guía de compra",
      titulo: "Motor central o de buje: cuál elegir en una bicicleta eléctrica",
      tituloSeo: "Motor central o de buje: qué bicicleta eléctrica elegir",
      resumen:
        "Diferencias entre el motor central y el de buje, con el tipo de motor y el par de las 14 bicicletas eléctricas de nuestro catálogo.",
      imagen: "/bikes/fischer-viator-42i.webp",
      imagenPlaceholder: "Bicicleta eléctrica de trekking con motor central en un camino de montaña",
      cuerpo: [
        "Elige motor central si subes cuestas a menudo o llevas peso, y motor de buje si te mueves por terreno llano y prefieres una bici sencilla. Pero mira también el par y el sensor: a veces dicen más que el tipo de motor.",
        { h2: "En qué se diferencian" },
        {
          tabla: {
            cabecera: ["", "Motor central", "Motor de buje"],
            filas: [
              ["Dónde va", "En el eje de los pedales", "En el centro de una rueda, casi siempre la trasera"],
              ["Cómo empuja", "A través de la cadena y los cambios", "Hace girar la rueda directamente"],
              ["En cuesta", "Aprovecha las marchas: con un desarrollo corto sube con menos esfuerzo", "No aprovecha las marchas"],
              ["Peso", "Centrado y bajo", "En la rueda"],
              ["Mantenimiento", "Cadena y piñones trabajan más", "Cambiar la rueda del motor es más laborioso"],
            ],
          },
        },
        { h2: "El par: por qué un buje puede igualar a un central" },
        "El par, en Nm, mide la fuerza con la que empuja el motor. En nuestro catálogo la cifra más alta es de 80 Nm y la comparten una bici de cada tipo: la Fischer Viator 4.2i, con motor central, y la Antgooat Speedy 29\", con motor de buje. No son equivalentes en una rampa larga, porque el central se ayuda de los cambios, pero el dato muestra que «de buje» no significa «flojo».",
        "Tampoco es cierto que un motor central sea siempre caro: la ONESPORT OT07 lo lleva y está entre las más baratas del catálogo.",
        { h2: "El sensor: lo que notas al pedalear" },
        "Un sensor de par mide la fuerza que haces y ajusta la ayuda. Un sensor de velocidad solo detecta que pedaleas, y la ayuda entra de forma más brusca. Los motores centrales suelen llevar sensor de par, pero también lo tienen varias bicis con motor de buje: la ENGWE P275 SE, la ADO Air20 Pro, la ENGWE EP-2 BOOST y la Fafrees FF20 CUV. La LEGEND EBIKES Siena usa sensor de velocidad.",
        { h2: "Qué motor lleva cada bici del catálogo" },
        {
          tabla: {
            cabecera: ["Modelo", "Motor", "Par"],
            filas: [
              ["Fischer Viator 4.2i", "Central", "80 Nm"],
              ["ONESPORT OT07", "Central", "65 Nm"],
              ["Antgooat Speedy 29\"", "Buje", "80 Nm"],
              ["Fafrees FF20 CUV", "Buje", "75 Nm"],
              ["Fafrees F20 Mate (triciclo)", "Buje", "65 Nm"],
              ["ENGWE EP-2 BOOST", "Buje", "55 Nm"],
              ["HITWAY BK6SL1", "Buje", "55 Nm"],
              ["ADO Air20 Pro", "Buje", "50 Nm"],
              ["ENGWE P275 SE", "Buje", "42 Nm"],
              ["LEGEND EBIKES Siena", "Buje", "40 Nm"],
              ["Bodywel T16PRO", "Buje", "38 Nm"],
              ["COLORWAY BK15", "Buje", "No publicado"],
              ["Touroll J1/J2 ST", "No publicado", "45 Nm"],
              ["Nilox X8 Plus", "No publicado", "No publicado"],
            ],
          },
        },
        { h2: "Cuál te conviene" },
        {
          lista: [
            "Ciudad llana y trayectos cortos: un motor de buje de unos 40 Nm es suficiente.",
            "Cuestas frecuentes, alforjas o rutas largas: motor central, o un buje de par alto si el presupuesto no llega.",
            "Si quieres una ayuda suave al arrancar: busca sensor de par, sea cual sea el motor.",
          ],
        },
        "Los datos son los que publica cada fabricante. No hemos medido el par ni probado las bicis.",
      ],
      productos: ["b15", "b03", "b08", "b02"],
      relacionados: ["guia-motores-bosch-shimano-yamaha", "mejores-ebikes-urbanas-2026", "mejores-ebikes-mas-de-120-kg"],
      fechaPublicacion: "2026-12-27",
    },
    {
      id: "guia-ayudas-compra",
      slug: "ayudas-comprar-bicicleta-electrica",
      categoria: "Ayudas",
      titulo: "Ayudas para comprar una bicicleta eléctrica en 2027",
      tituloSeo: "Ayudas para comprar una bicicleta eléctrica en 2027",
      resumen:
        "Madrid da hasta 600 € y Barcelona hasta 400 €, u 800 € si es de carga. Requisitos, plazos y cuánto recibirías, con fuentes oficiales.",
      imagen: "/bikes/engwe-p275-se.webp",
      imagenPlaceholder: "Bicicleta eléctrica urbana aparcada junto a un carril bici",
      cuerpo: [
        "Para 2027 hemos confirmado dos ayudas en fuentes oficiales: la Comunidad de Madrid da hasta 600 € por una bicicleta eléctrica, y el Ayuntamiento de Barcelona, hasta 400 €, u 800 € si es de carga. A 28 de diciembre de 2026 no hemos encontrado ninguna convocatoria estatal abierta.",
        { h2: "Madrid y Barcelona, comparadas" },
        {
          tabla: {
            cabecera: ["", "Comunidad de Madrid", "Ciudad de Barcelona"],
            filas: [
              ["Importe", "Hasta el 50 % del precio sin impuestos, máximo 600 €", "Hasta el 40 % del precio sin IVA, máximo 400 € (800 € las de carga)"],
              ["Quién puede pedirla", "Mayores de edad empadronados en la Comunidad", "Personas empadronadas y sociedades con domicilio en la ciudad"],
              ["Compras que cubre", "Del 1 de enero de 2024 al 31 de diciembre de 2028", "Desde el 1 de diciembre de 2026"],
              ["Cuándo se pide", "Hasta el 31 de diciembre de 2028 si compras desde el 27 de noviembre de 2026", "Cuando abra la primera convocatoria, prevista para principios de 2027"],
              ["Cuántas", "Una por persona en todo el programa", "Una por persona; hasta cinco por sociedad"],
            ],
          },
        },
        "En Madrid, si compraste antes del 27 de noviembre de 2026, el plazo es de tres meses desde la compra. Los triciclos tienen su propia ayuda: hasta el 30 % del precio sin impuestos, con un máximo de 1.500 €.",
        { h2: "Cuánto recibirías" },
        "El porcentaje se aplica al precio sin IVA, así que las bicis baratas no llegan al máximo. Estos ejemplos son un cálculo nuestro con un IVA del 21 %:",
        {
          tabla: {
            cabecera: ["Precio con IVA", "Madrid", "Barcelona (urbana)"],
            filas: [
              ["700 €", "Hasta 289 €", "Hasta 231 €"],
              ["1.000 €", "Hasta 413 €", "Hasta 331 €"],
              ["1.500 €", "600 €, el máximo", "400 €, el máximo"],
            ],
          },
        },
        { h2: "Qué debe cumplir la bici en Madrid" },
        {
          lista: [
            "Motor de hasta 250 W que deja de ayudar antes de 25 km/h o al dejar de pedalear.",
            "Batería de litio de 248 Wh o más.",
            "Luces delantera y trasera. Las que compres después de presentar la solicitud no cuentan.",
            "Cuadro rígido, sin doble suspensión.",
            "Factura de menos de 3.000 €, IVA incluido.",
          ],
        },
        "Cuidado con la doble suspensión. Según sus fichas, la Fafrees FF20 CUV, el triciclo Fafrees F20 Mate y la Bodywel T16PRO llevan amortiguador además de horquilla, así que no cumplirían ese requisito. Si tu bici es plegable, pregunta antes cómo interpretan «cuadro rígido».",
        "La factura debe estar a tu nombre e incluir marca, modelo y número de serie o bastidor. Si compras por internet, confirma antes que la tienda pondrá esos datos.",
        { h2: "Qué debe cumplir la bici en Barcelona" },
        {
          lista: [
            "Ser nueva, con timbre, luces y reflectantes.",
            "Motor de hasta 250 W que corta a 25 km/h y solo funciona al pedalear.",
            "Estar inscrita en el Biciregistro, según las bases aprobadas inicialmente en octubre de 2026.",
          ],
        },
        "La convocatoria aún no está abierta y puede concretar más condiciones. Guarda la factura si compras antes.",
        { h2: "¿Y la ayuda del Ayuntamiento de Madrid?" },
        "Es distinta de la autonómica y ahora está cerrada. La convocatoria Cambia 360 de 2026 daba hasta el 50 % del precio sin impuestos ni accesorios, con un máximo de 400 €, a mayores de edad residentes en el municipio. Se pedía del 15 de abril al 15 de septiembre. No hemos encontrado la de 2027.",
        "La de 2026 era compatible con otras ayudas públicas si entre todas no llegaban al 75 % del coste subvencionable. Si sale una nueva, comprueba si mantiene esa regla.",
        { h2: "¿Hay ayuda estatal?" },
        "El Real Decreto-ley 1/2025 creó un programa de ayudas para comprar bicicletas de pedaleo asistido, pero dejó sus condiciones para una norma posterior que no hemos encontrado publicada. No la confundas con el Programa Auto+ de 2026: es para otros vehículos eléctricos y no incluye bicicletas.",
        { h2: "¿Y en el resto de España?" },
        "Esta lista no es completa. Otras comunidades y ayuntamientos pueden tener ayudas; aquí solo incluimos las que hemos leído en su web oficial. Pregunta en la tuya antes de comprar, porque algunas exigen pedir la ayuda en un plazo corto.",
      ],
      fuentes: [
        { titulo: "Comunidad de Madrid: Plan Mueve Madrid", url: "https://www.comunidad.madrid/medio-ambiente/plan-mueve-madrid-ayudas-fomento-movilidad-sostenible-accesible-todos-comunidad-madrid" },
        { titulo: "BOCM, 26 de noviembre de 2026: prórroga del Plan Mueve Madrid", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/11/26/BOCM-20261126-11.PDF" },
        { titulo: "BOCM, 19 de marzo de 2026: Cambia 360 del Ayuntamiento de Madrid", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/03/19/BOCM-20260319-52.PDF" },
        { titulo: "Ayuntamiento de Barcelona: ayudas para bicicletas eléctricas (11 de diciembre de 2026)", url: "https://www.barcelona.cat/infobarcelona/es/tema/movilidad-y-transportes/luz-verde-a-las-ayudas-para-la-adquisicion-de-bicicletas-electricas_42223.html" },
        { titulo: "Ayuntamiento de Barcelona: aprobación inicial de las bases (en catalán)", url: "https://ajuntament.barcelona.cat/premsa/2026/10/24/lajuntament-aprova-inicialment-les-bases-reguladores-dels-ajuts-de-400-euros-per-a-ladquisicio-de-bicicletes-electriques/" },
        { titulo: "Real Decreto-ley 1/2025, artículos 29 a 33 (BOE)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-1560" },
        { titulo: "Real Decreto 609/2026, Programa Auto+ (BOE)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-16010" },
      ],
      productos: [],
      relacionados: ["mejores-ebikes-menos-1000-euros", "mejores-ebikes-menos-2000-euros", "guia-normativa-espana"],
      fechaPublicacion: "2026-12-27",
      fechaActualizacion: "2026-12-28",
    },
  ] as Guia[],

  mejores: [
    {
      id: "mejores-ebikes-urbanas-2026",
      slug: "mejores-ebikes-urbanas",
      categoriaId: "urbanas",
      titulo: "Las mejores bicicletas eléctricas urbanas de 2026",
      tituloSeo: "Mejores bicicletas eléctricas urbanas de 2026",
      resumen: "Tres perfiles distintos para moverte por ciudad, según lo que dice su ficha técnica: la de más autonomía, la de más par y la de entrada.",
      intro:
        "No existe «la mejor» bicicleta eléctrica urbana: existe la mejor para tu trayecto y tu presupuesto. Aquí comparamos las tres urbanas de nuestro catálogo según sus especificaciones publicadas, en vez de forzar un único ganador.",
      criterios: [
        { titulo: "Autonomía anunciada", descripcion: "Km que declara el fabricante para cada modelo." },
        { titulo: "Par motor", descripcion: "Nm del motor, cuando el fabricante lo publica." },
        { titulo: "Peso y frenos", descripcion: "Kilos a mover a mano y tipo de frenos, cuando están confirmados." },
        { titulo: "Batería", descripcion: "Capacidad en Wh y si se puede extraer." },
      ],
      ganadores: [
        { bikeId: "b03", motivo: "24 kg confirmados y el par más alto (65 Nm) de las tres urbanas del catálogo." },
        { bikeId: "b02", motivo: "Autonomía anunciada de hasta 120 km, la más alta de las urbanas, con frenos hidráulicos confirmados." },
        { bikeId: "b01", motivo: "La de entrada: batería extraíble de 540 Wh y autonomía estimada de 40-80 km." },
      ],
      faq: [
        {
          pregunta: "¿Necesito una e-bike con motor central para uso urbano?",
          respuesta: "No necesariamente. Un motor de buje cumple bien en ciudad llana y trayectos cortos; el motor central se nota más en cuestas y arranques con carga.",
        },
        {
          pregunta: "¿Merece la pena pagar más por batería extraíble?",
          respuesta: "Si no tienes dónde enchufar la bici entera (garaje comunitario sin toma, por ejemplo), sí: puedes subir solo la batería a casa a cargar.",
        },
        {
          pregunta: "¿Qué autonomía es suficiente para ciudad?",
          respuesta: "Para trayectos urbanos de menos de 15 km al día, 300-400 Wh suelen bastar sin cargar cada noche.",
        },
      ],
      relacionados: ["mejores-ebikes-menos-1000-euros", "guia-motor-central-buje", "guia-ayudas-compra"],
      imagenPlaceholder: "Tres e-bikes urbanas distintas aparcadas una junto a otra en una calle",
    },
    {
      id: "mejores-ebikes-menos-1000-euros",
      slug: "menos-de-1000-euros",
      titulo: "Las mejores bicicletas eléctricas por menos de 1.000 € (2026)",
      tituloSeo: "Mejores bicicletas eléctricas por menos de 1.000 €",
      resumen: "Cuatro bicis de nuestro catálogo que destacan por su ficha técnica, y en qué recorta cada una.",
      intro:
        "Para ciudad, la ONESPORT OT07 es la que más ofrece por menos de 1.000 € según su ficha: motor central y frenos hidráulicos. Si necesitas plegarla, mira la HITWAY BK6SL1, y si buscas gastar lo mínimo, la Bodywel T16PRO. Usamos precios orientativos de 2026: confirma el actual en la tienda.",
      criterios: [
        { titulo: "Frenos", descripcion: "Solo dos de las siete confirman frenos hidráulicos." },
        { titulo: "Motor", descripcion: "Tipo de motor y par en Nm, cuando el fabricante los publica." },
        { titulo: "Batería", descripcion: "Capacidad en Wh, más fiable que los km anunciados." },
        { titulo: "Datos completos", descripcion: "Dejamos fuera las fichas a las que les falta el par o la batería." },
      ],
      ganadores: [
        { bikeId: "b03", motivo: "Motor central de 65 Nm y frenos hidráulicos, algo poco habitual a este precio. A cambio, su batería de 374 Wh es de las más pequeñas." },
        { bikeId: "b02", motivo: "Frenos hidráulicos, sensor de par y 120 km anunciados, la mayor autonomía de las urbanas del catálogo." },
        { bikeId: "b04", motivo: "La plegable con más batería por debajo de 1.000 €: 562 Wh. Pesa 29 kg y sus frenos de disco son mecánicos." },
        { bikeId: "b11", motivo: "La opción de entrada. Plegable de 20,8 kg para trayectos cortos y llanos: su autonomía es de 35 a 45 km." },
      ],
      faq: [
        {
          pregunta: "¿Qué otras bicicletas eléctricas del catálogo cuestan menos de 1.000 €?",
          respuesta: "Según nuestros precios orientativos, la COLORWAY BK15, la Touroll J1/J2 ST y la Nilox X8 Plus. No están en la selección porque les falta un dato importante: el par motor en la COLORWAY y la Nilox, y los Wh de la batería en la Touroll.",
        },
        {
          pregunta: "¿En qué recorta una bicicleta eléctrica de menos de 1.000 €?",
          respuesta: "Sobre todo en frenos y en información. De las siete que tenemos por debajo de ese precio, solo la ONESPORT OT07 y la ENGWE P275 SE confirman frenos hidráulicos.",
        },
        {
          pregunta: "¿Hay ayudas para comprar una bicicleta eléctrica barata?",
          respuesta: "En la Comunidad de Madrid y en Barcelona, sí, pero son un porcentaje del precio sin IVA. Por una bici de 700 € recibirías como mucho unos 289 € en Madrid o 231 € en Barcelona, si cumple los requisitos.",
        },
      ],
      relacionados: ["guia-ayudas-compra", "mejores-ebikes-baratas-frenos-hidraulicos-2026", "guia-motor-central-buje"],
      imagenPlaceholder: "Bicicleta eléctrica urbana económica aparcada en la calle",
    },
    {
      id: "mejores-ebikes-mas-de-120-kg",
      slug: "para-mas-de-120-kg",
      titulo: "Bicicletas eléctricas para personas de más de 120 kg",
      tituloSeo: "Bicicletas eléctricas para personas de más de 120 kg",
      resumen: "Solo cuatro de las 14 bicis de nuestro catálogo publican una carga máxima de 150 kg o más. Las comparamos y te explicamos qué margen dejar.",
      intro:
        "Si pesas más de 120 kg, busca una carga máxima publicada de 150 kg o más. En nuestro catálogo la cumplen cuatro modelos. De los otros diez, siete se quedan en 120 kg o menos y tres no publican el dato.",
      criterios: [
        { titulo: "Carga máxima", descripcion: "La que publica el fabricante. Incluye también ropa, mochila y equipaje." },
        { titulo: "Frenos", descripcion: "Con más peso hace falta más frenada: mejor hidráulicos." },
        { titulo: "Par motor", descripcion: "Más Nm ayudan a arrancar y a subir cuestas con más peso." },
      ],
      ganadores: [
        { bikeId: "b13", motivo: "200 kg de carga máxima, la más alta del catálogo, con 75 Nm y frenos hidráulicos. Es una bici de carga: larga y de 38 kg." },
        { bikeId: "b14", motivo: "180 kg de carga máxima. Es un triciclo, así que no hay que mantener el equilibrio, pero pesa 40 kg y ocupa más." },
        { bikeId: "b15", motivo: "150 kg de carga máxima, motor central de 80 Nm y frenos hidráulicos Shimano." },
        { bikeId: "b12", motivo: "150 kg de carga máxima. Es plegable, con neumáticos anchos, pero sus frenos de disco son mecánicos." },
      ],
      faq: [
        {
          pregunta: "¿Qué margen conviene dejar?",
          respuesta: "Suma tu peso, la ropa, la mochila y lo que lleves en el portaequipajes. Si pesas 130 kg, en una bici de 150 kg te quedan 20 kg para todo lo demás.",
        },
        {
          pregunta: "¿La carga máxima incluye el peso de la bici?",
          respuesta: "Depende de la marca. Algunas publican el peso total admisible, que incluye la propia bici, y eso reduce mucho el margen. Si vas justo, pregúntalo al vendedor antes de comprar.",
        },
        {
          pregunta: "¿Puedo usar una bici de 120 kg de carga máxima si peso algo más?",
          respuesta: "No lo recomendamos: cuadro, ruedas y frenos trabajarían por encima de lo que el fabricante ha previsto.",
        },
      ],
      relacionados: ["guia-motor-central-buje", "mejores-ebikes-cargo-ninos-2026", "guia-autonomia-necesaria"],
      imagenPlaceholder: "Bicicleta eléctrica de carga con cuadro reforzado",
    },
    {
      id: "mejores-ebikes-menos-2000-euros",
      slug: "mejores-ebikes-menos-de-2000-euros",
      titulo: "Las mejores bicicletas eléctricas por menos de 2.000 € (2026)",
      tituloSeo: "Mejores bicicletas eléctricas por menos de 2.000 €",
      resumen: "Dónde se recorta a este precio, y qué modelos de nuestro catálogo recortan mejor según sus especificaciones publicadas.",
      intro:
        "Por debajo de 2.000 € toda bicicleta eléctrica recorta en algo: frenos, batería, componentes o equipamiento. La pregunta útil no es «cuál es perfecta» sino «cuál recorta lo que menos te importa a ti». Usamos precios orientativos de 2026: confirma el actual en la tienda.",
      criterios: [
        { titulo: "Batería y autonomía", descripcion: "Wh de la batería y km que anuncia el fabricante." },
        { titulo: "Par motor", descripcion: "Nm publicados, cuando el fabricante los confirma." },
        { titulo: "Frenos", descripcion: "Disco hidráulico frente a mecánico o sin confirmar a este rango de precio." },
      ],
      ganadores: [
        { bikeId: "b10", motivo: "Trekking de entrada con 45 Nm de par, frenos de disco y batería extraíble." },
        { bikeId: "b03", motivo: "Motor central de 65 Nm, frenos hidráulicos y peso confirmado (24 kg)." },
        { bikeId: "b12", motivo: "Plegable con sensor de par, 624 Wh de batería y neumáticos fat 20×4.0\"." },
      ],
      faq: [
        {
          pregunta: "¿Qué es lo primero que recortan las e-bikes baratas?",
          respuesta: "Casi siempre los frenos (mecánicos en vez de disco hidráulico) y la información publicada: muchas fichas de entrada omiten peso, marchas o tipo exacto de motor.",
        },
        {
          pregunta: "¿Compensa esperar y ahorrar para una gama más alta?",
          respuesta: "Depende del uso: para trayectos cortos y llanos, una bici de entrada bien elegida cumple perfectamente y no hace falta sobrepagar.",
        },
      ],
      relacionados: ["mejores-ebikes-menos-1000-euros", "guia-ayudas-compra", "mejores-ebikes-mas-de-120-kg"],
      imagenPlaceholder: "E-bike económica con etiqueta de precio visible en una tienda",
    },
    {
      id: "mejores-ebikes-plegables-maletero-2026",
      slug: "mejores-ebikes-plegables-para-el-maletero",
      categoriaId: "plegables",
      titulo: "Las 3 mejores bicicletas eléctricas plegables para el maletero",
      tituloSeo: "Mejores bicicletas eléctricas plegables para el maletero",
      resumen: "Las plegables de nuestro catálogo ordenadas por lo que de verdad importa para el coche: cuánto pesan al levantarlas y si se pliegan al 100 %.",
      intro:
        "Para el maletero, la ficha que más importa no es la autonomía: es el peso (lo que vas a levantar cada vez) y si el fabricante la llama «plegable» de verdad o «semiplegable». Aquí van las tres plegables destacadas de nuestro catálogo con esos datos claros, sin asumir tamaños de maletero que no hemos podido confirmar.",
      criterios: [
        { titulo: "Peso", descripcion: "Kilos a levantar para meterla y sacarla del maletero, según ficha del fabricante." },
        { titulo: "Plegado real", descripcion: "Si se pliega al 100 % o el fabricante la describe como «semiplegable»." },
        { titulo: "Autonomía anunciada", descripcion: "Km declarados, para no quedarte tirado si la usas también fuera del coche." },
      ],
      ganadores: [
        { bikeId: "b05", motivo: "19 kg con transmisión por correa, motor Bafang 50 Nm con sensor de par, NFC e IPX6: la plegable más completa del catálogo." },
        { bikeId: "b06", motivo: "Ruedas de 24\", las más grandes entre las plegables: más estabilidad y comodidad de paseo, con equipamiento completo y fabricación española." },
        { bikeId: "b04", motivo: "La de más autonomía anunciada del trío (70-150 km) con 562 Wh. Incluye portaequipajes y bolsa, pero pesa 29 kg." },
      ],
      faq: [
        {
          pregunta: "¿Todas las e-bikes «plegables» se pliegan al 100 %?",
          respuesta: "No. Algunos fabricantes usan «plegable» para modelos que solo doblan el manillar o el sillín («semiplegables»), no el cuadro completo. Antes de comprar, comprueba si el fabricante especifica que se pliega por el centro del cuadro.",
        },
        {
          pregunta: "¿Qué tamaño de maletero necesito?",
          respuesta: "Depende del modelo, y no todos los fabricantes publican las medidas exactas plegada. Si el espacio es muy justo, comprueba las dimensiones plegadas en la ficha del fabricante antes de comprar en vez de asumirlas.",
        },
        {
          pregunta: "¿Cuánto pesa una e-bike plegable normal?",
          respuesta: "Las tres plegables de esta selección van de 19 a 29 kg. Si vas a levantarla a menudo, mira ese dato antes de elegir.",
        },
      ],
      relacionados: ["guia-plegable-tren", "mejores-ebikes-menos-1000-euros"],
      imagenPlaceholder: "E-bike plegable junto al maletero abierto de un coche",
    },
    {
      id: "mejores-ebikes-cargo-ninos-2026",
      slug: "mejores-ebikes-de-carga-para-llevar-ninos",
      categoriaId: "cargo",
      titulo: "Las mejores bicicletas eléctricas de carga para llevar niños al cole",
      tituloSeo: "Mejores bicicletas eléctricas de carga para llevar niños",
      resumen: "Triciclo o cargo compacta: dos opciones de nuestro catálogo comparadas por estabilidad y carga máxima, no solo por precio.",
      intro:
        "Para llevar niños, la pregunta no es solo «cuánto carga» — es si necesitas mantener el equilibrio con ese peso detrás o delante. Comparamos dos modelos de carga de nuestro catálogo por carga máxima, tipo de cuadro y lo que declara cada fabricante.",
      criterios: [
        { titulo: "Estabilidad", descripcion: "Triciclo (no requiere equilibrio) frente a cargo de dos ruedas longtail o compacta." },
        { titulo: "Carga máxima", descripcion: "Kg que admite el fabricante entre conductor, niños y carga." },
        { titulo: "Par motor", descripcion: "Nm del motor: cuanto más peso llevas, más se nota al arrancar en cuesta." },
      ],
      ganadores: [
        { bikeId: "b14", motivo: "Es un triciclo: no hace falta mantener el equilibrio con el peso de un niño detrás, la diferencia real frente a una cargo de dos ruedas." },
        { bikeId: "b13", motivo: "Cargo compacta de dos ruedas con neumáticos fat 20×3.0\" y doble suspensión, 200 kg de carga máxima y 75 Nm de par para arrancar con peso." },
      ],
      faq: [
        {
          pregunta: "¿Triciclo o cargo de dos ruedas para llevar niños?",
          respuesta: "El triciclo no requiere mantener el equilibrio, lo que puede dar más tranquilidad a baja velocidad o al parar. A cambio ocupa más espacio y gira de forma distinta a una bici normal — no es una decisión solo de gustos.",
        },
        {
          pregunta: "¿Qué carga máxima necesito para dos niños?",
          respuesta: "Depende del peso de los niños y de si además llevas mochilas o compra. Los modelos de esta selección admiten hasta 180 o 200 kg entre conductor, niños y carga; comprueba siempre la cifra del fabricante para tu caso concreto.",
        },
        {
          pregunta: "¿Necesito más par motor si llevo niños?",
          respuesta: "Sí: arrancar en cuesta con peso extra exige más del motor. Un par motor alto (65-75 Nm en las bicis de carga de este catálogo) ayuda a que el arranque no se note forzado.",
        },
      ],
      relacionados: ["mejores-ebikes-mas-de-120-kg", "guia-ayudas-compra", "guia-normativa-espana"],
      imagenPlaceholder: "E-bike de carga con niño sentado en el asiento trasero en una calle residencial",
    },
    {
      id: "mejores-ebikes-baratas-frenos-hidraulicos-2026",
      slug: "mejores-ebikes-baratas-con-frenos-hidraulicos",
      titulo: "Las bicicletas eléctricas más baratas con frenos hidráulicos confirmados",
      tituloSeo: "Bicicletas eléctricas baratas con frenos hidráulicos",
      resumen: "Muchas bicicletas eléctricas de entrada no aclaran qué frenos llevan. Estas tres confirman que son hidráulicos, ordenadas de menor a mayor precio.",
      intro:
        "En e-bikes de entrada, los frenos son de lo primero que se recorta: muchas fichas económicas ni siquiera especifican si son hidráulicos o mecánicos. Estas son las tres bicis más baratas de nuestro catálogo con frenos hidráulicos confirmados por el fabricante, no asumidos. Usamos precios orientativos de 2026: confirma el actual en la tienda.",
      criterios: [
        { titulo: "Precio", descripcion: "Orden según los precios orientativos que reunimos en 2026." },
        { titulo: "Frenos", descripcion: "Solo se incluyen modelos con hidráulicos confirmados, no «disco (tipo no confirmado)»." },
        { titulo: "Qué más incluye", descripcion: "Autonomía, par motor u otros extras." },
      ],
      ganadores: [
        { bikeId: "b03", motivo: "Frenos hidráulicos confirmados y el par motor más alto de las urbanas (65 Nm)." },
        { bikeId: "b02", motivo: "Frenos hidráulicos confirmados y la autonomía anunciada más alta de las urbanas del catálogo (hasta 120 km)." },
        { bikeId: "b08", motivo: "720 Wh, 80 Nm de par y frenos hidráulicos — la eMTB con la batería más grande del catálogo." },
      ],
      faq: [
        {
          pregunta: "¿Por qué importan los frenos hidráulicos frente a los mecánicos?",
          respuesta: "Los hidráulicos suelen frenar con más potencia y consistencia, y necesitan menos mantenimiento (no hay que tensar un cable). En una e-bike, que pesa y acelera más que una bici normal, esa diferencia se nota más.",
        },
        {
          pregunta: "¿Todas las e-bikes baratas tienen frenos hidráulicos?",
          respuesta: "No. Varios modelos de entrada de nuestro propio catálogo solo confirman «disco», sin especificar si es hidráulico o mecánico — por eso esta selección solo incluye los que sí lo confirman explícitamente.",
        },
      ],
      relacionados: ["mejores-ebikes-menos-1000-euros", "mejores-ebikes-mas-de-120-kg"],
      imagenPlaceholder: "Detalle de una pinza de freno de disco hidráulico en una rueda de e-bike",
    },
  ] as Mejor[],

  accesorios: [
    {
      id: "acc-casco-urbano",
      slug: "casco-urbano-homologado",
      nombre: "Casco urbano homologado",
      categoria: "Seguridad",
      precioAprox: 45,
      nota: "Desde octubre de 2026 es obligatorio en vías interurbanas, y en cualquier vía para menores de 16 años. En ciudad no lo es para el resto, salvo que trabajes en bici, pero reduce el riesgo de lesión en una caída.",
      paraQue: "Protección en trayectos urbanos y commuting diario.",
      imagenPlaceholder: "Casco de bicicleta urbano en color mate sobre una mesa",
    },
    {
      id: "acc-candado-u",
      slug: "candado-tipo-u-alta-seguridad",
      nombre: "Candado tipo U de alta seguridad",
      categoria: "Seguridad",
      precioAprox: 60,
      nota: "Una e-bike es un objetivo más atractivo para el robo que una bici convencional: no escatimes en el candado.",
      paraQue: "Evitar el robo al dejar la bici en la calle.",
      imagenPlaceholder: "Candado tipo U anclando una e-bike a una farola",
    },
    {
      id: "acc-luces",
      slug: "luces-delantera-trasera-recargables",
      nombre: "Set de luces delantera y trasera recargables",
      categoria: "Visibilidad",
      precioAprox: 35,
      nota: "Muchas e-bikes de gama media-alta ya las llevan integradas; en las más básicas conviene añadirlas.",
      paraQue: "Visibilidad y seguridad en trayectos con poca luz.",
      imagenPlaceholder: "Luz trasera de e-bike encendida en la oscuridad",
    },
    {
      id: "acc-alforjas",
      slug: "alforjas-impermeables",
      nombre: "Alforjas impermeables",
      categoria: "Transporte",
      precioAprox: 70,
      nota: "Imprescindibles en bicis de trekking o cicloturismo; útiles también para la compra semanal en una urbana.",
      paraQue: "Cargar equipaje o compra sin mochila.",
      imagenPlaceholder: "Alforjas impermeables instaladas en un portabultos trasero",
    },
    {
      id: "acc-funda-bateria",
      slug: "funda-protectora-bateria",
      nombre: "Funda protectora de batería",
      categoria: "Mantenimiento",
      precioAprox: 25,
      nota: "Protege la batería de golpes, lluvia y radiación solar directa, especialmente en baterías no extraíbles.",
      paraQue: "Alargar la vida útil de la batería.",
      imagenPlaceholder: "Funda de neopreno cubriendo una batería de e-bike integrada en el cuadro",
    },
    {
      id: "acc-soporte-movil",
      slug: "soporte-movil-manillar",
      nombre: "Soporte de móvil para manillar",
      categoria: "Accesorios",
      precioAprox: 20,
      nota: "Útil para navegación GPS en rutas largas; elige uno con sujeción firme y protección ante vibraciones.",
      paraQue: "Usar el móvil como navegador durante la ruta.",
      imagenPlaceholder: "Teléfono móvil montado en un soporte sobre el manillar de una e-bike",
    },
    {
      id: "acc-guardabarros",
      slug: "guardabarros-universales",
      nombre: "Guardabarros universales",
      categoria: "Componentes",
      precioAprox: 30,
      nota: "En modelos que no los llevan de serie, evitan salpicaduras en días de lluvia.",
      paraQue: "Ir a trabajar sin mancharte de barro o agua.",
      imagenPlaceholder: "Guardabarros trasero instalado sobre la rueda de una e-bike urbana",
    },
    {
      id: "acc-cargador-rapido",
      slug: "cargador-rapido-adicional",
      nombre: "Cargador rápido adicional",
      categoria: "Batería",
      precioAprox: 90,
      nota: "Útil si cargas en dos sitios distintos (casa y trabajo) para no tener que llevar el cargador contigo.",
      paraQue: "Cargar más rápido o en dos ubicaciones distintas.",
      imagenPlaceholder: "Cargador de e-bike enchufado junto a una batería extraíble",
    },
  ] as Accesorio[],

  trustItems: [
    "Comparamos especificaciones oficiales publicadas por cada fabricante",
    "El precio lo consultas en la tienda, siempre actualizado",
    "Señalamos con claridad qué enlaces son de afiliado",
    "Nunca alteramos una puntuación por acuerdos comerciales",
  ],
};

export type EbgData = typeof EBG_DATA;
