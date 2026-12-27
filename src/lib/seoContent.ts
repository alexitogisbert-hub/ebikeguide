/**
 * Copys y contenido de SEO on-page orientados a intención de búsqueda real. Todo lo que
 * afirma un dato de producto (peso, par motor, precio) está anclado a EBG_DATA — nunca se
 * inventa un dato ni se promete un resultado ("bicis por menos de X€") que el catálogo
 * actual no puede respaldar.
 */

/**
 * Las categorías son catálogo (modelos, precios, filtros). El «mejores…» es de las páginas de
 * /mejores-bicicletas-electricas/: no usarlo aquí para que no compitan por la misma búsqueda.
 */
export const CATEGORY_TITLES: Record<string, string> = {
  urbanas: "Bicicletas eléctricas urbanas: modelos y precios",
  plegables: "Bicicletas eléctricas plegables: modelos y precios",
  montana: "Bicicletas eléctricas de montaña: precio y ficha técnica",
  trekking: "Bicicletas eléctricas de trekking: modelos y precios",
  cargo: "Bicicletas eléctricas de carga: precio y ficha técnica",
};

export type IntentBlock = { heading: string; body: string };

/**
 * Bloques de contenido por categoría con encabezados que calcan frases de búsqueda reales.
 * Solo se rellenan categorías donde el catálogo actual respalda una respuesta honesta —
 * no se añade contenido de relleno a categorías sin un dato real que sostenga el titular.
 */
export const CATEGORY_INTENT_CONTENT: Record<string, IntentBlock[]> = {
  urbanas: [
    {
      heading: "Peso, par motor y precio de las bicicletas eléctricas urbanas",
      body: "En nuestro catálogo, la ONESPORT OT07 combina el mismo peso que la más ligera de la categoría (24 kg) con el par motor más alto de las tres urbanas (65 Nm), a 729 €. La ENGWE P275 SE pesa igual (24 kg) pero con menos par (42 Nm) y algo más cara (899 €). Si el precio es lo único que importa, la COLORWAY BK15 es la más barata (600 €), aunque también la más pesada (39 kg) y sin par motor confirmado por el fabricante.",
    },
  ],
  trekking: [
    {
      heading: "Par motor y precio de las bicicletas eléctricas de trekking",
      body: "La Fischer Viator 4.2i tiene 80 Nm de par motor, el más alto de las bicis de trekking del catálogo, útil si vas a cargar alforjas o hacer rutas con desnivel. Cuesta 1.400 €, casi el doble que la Touroll J1/J2 ST (699 €, 45 Nm), que es la opción más económica de esta categoría si no necesitas tanto par.",
    },
  ],
  cargo: [
    {
      heading: "¿Qué bicicleta eléctrica de carga tenemos analizada para niños o la compra?",
      body: "Por ahora solo hemos investigado un modelo en esta categoría: la Fafrees FF20 CUV (1.800 €), con doble suspensión, carga máxima de 200 kg y autonomía de 100 a 140 km, pensada para llevar peso de forma estable, no solo para desplazarse. Iremos ampliando esta categoría con más modelos según los investiguemos.",
    },
  ],
  montana: [
    {
      heading: "¿Cuál es la mejor bicicleta eléctrica de montaña que hemos analizado?",
      body: "De momento solo hemos analizado una: la Antgooat Speedy 29\", con 720 Wh de batería extraíble, 80 Nm de par, frenos hidráulicos y horquilla delantera por 1.299 €. Con un solo modelo no hay ranking posible; cuando sumemos más, los compararemos aquí.",
    },
    {
      heading: "¿Hace falta doble suspensión?",
      body: "Solo si el terreno es técnico o el descenso es exigente. Para pistas y caminos, una rígida con buena horquilla delantera suele bastar.",
    },
    {
      heading: "Qué dato mirar para subir cuestas: el par motor",
      body: "El par motor (Nm) es lo que de verdad determina cómo responde una bicicleta eléctrica en rampa, no la potencia nominal, limitada por ley a 250 W en la mayoría de casos. En nuestro catálogo, la Antgooat Speedy 29\" tiene 80 Nm de par, el valor más alto del catálogo, empatada con la Fischer Viator 4.2i de trekking.",
    },
    {
      heading: "¿Hay bicicletas eléctricas de montaña por menos de 1.000 €?",
      body: "Ahora mismo no tenemos ninguna bicicleta eléctrica de montaña por debajo de 1.000 € en catálogo: mantener un motor con par alto y buena suspensión tiene un coste que rara vez baja de esa franja. La opción más asequible que hemos investigado en esta categoría es la Antgooat Speedy 29\" (1.299 €). Si tu presupuesto es más ajustado, nuestras urbanas y plegables con buen par motor sí bajan de los 1.000 €.",
    },
  ],
  plegables: [
    {
      heading: "Medidas y peso de las bicicletas eléctricas plegables",
      body: "Si vas a guardarla en el maletero o en la entrada de casa, el peso y las medidas ya plegada importan más que la autonomía. La ADO Air20 Pro es la más compacta del catálogo con estas medidas (85 × 48 × 67 cm plegada) y solo 19 kg. La Legend Ebikes Siena pliega en un formato similar (86,5 × 79,8 × 46 cm) con 21 kg. La Bodywel T16PRO es otra opción ligera, con 20,8 kg, aunque no publica sus medidas ya plegada.",
    },
  ],
};

export type FaqItem = { pregunta: string; respuesta: string; guiaHref?: string; /** Norma o fuente oficial que respalda la respuesta. */ fuente?: { titulo: string; url: string } };

/** FAQ general sobre autonomía, mantenimiento y normativa, reutilizada en portada y categorías. */
export const FAQ_GENERAL: FaqItem[] = [
  {
    pregunta: "¿Cuánta autonomía real tiene una bicicleta eléctrica?",
    respuesta:
      "Depende del nivel de asistencia, el peso y el terreno: la cifra del fabricante suele venir del test más favorable posible, y en condiciones reales (asistencia alta, cuestas, más peso) es habitual perder entre un 30 % y un 50 % de esa cifra. En nuestro catálogo, por ejemplo, la ENGWE EP-2 BOOST declara hasta 120 km con 624 Wh, y la HITWAY BK6SL1 entre 70 y 150 km con 562 Wh.",
    guiaHref: "/guias/como-elegir-la-autonomia-que-necesitas/",
  },
  {
    pregunta: "¿Cómo debo cuidar la batería de mi bicicleta eléctrica?",
    respuesta:
      "Carga entre el 20 % y el 80 % en el día a día en vez de siempre al 100 %, evita dejarla al sol o en el maletero del coche en verano, y si no vas a usar la bici durante varias semanas, guárdala con la batería en torno al 50-60 % de carga. Una batería extraíble facilita mucho este cuidado porque puedes guardarla en casa sin dejar la bici entera fuera.",
    guiaHref: "/guias/cuidados-basicos-bateria-e-bike/",
  },
  {
    pregunta: "¿Necesito casco, seguro, matrícula o carné para una bicicleta eléctrica en España?",
    respuesta:
      "Si es una EPAC (motor de hasta 250 W que deja de ayudar antes de los 25 km/h o si dejas de pedalear), no necesitas matrícula, seguro obligatorio ni carné, y puedes usar el carril bici. El casco sí es obligatorio desde el 1 de octubre de 2026 en vías interurbanas, y en cualquier vía para los menores de 16 años y para quienes trabajan en bici. En ciudad, para el resto, es solo recomendable.",
    guiaHref: "/guias/normativa-e-bikes-espana/",
    fuente: { titulo: "Real Decreto 518/2026 en el BOE", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889" },
  },
];
