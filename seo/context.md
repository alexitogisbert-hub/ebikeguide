# Contexto de eBikeGuide

Construido el 2026-12-25 leyendo el código. Cada dato lleva su fuente. Si el código cambia, manda el código.

## Producto
- Comparador de bicicletas eléctricas en español (raíz) e inglés (`/en/`). Fuente: `src/lib/i18n.ts`, `src/app/sitemap.ts`.
- 14 bicicletas: 3 urbanas, 7 plegables, 2 de trekking, 1 de montaña y 1 de carga. Fuente: `BIKES_RAW` en `src/data/ebg-data.ts`.
- Precios de 430 € (Bodywel T16PRO) a 2.399 € (Fafrees F20 Mate). 7 de las 14 cuestan menos de 1.000 €. Son orientativos. Fuente: campo `precio`.
- Herramientas: comparador, cuestionario, calculadora de autonomía y favoritos. Fuente: `src/views/`.
- La nota sale de ponderar datos publicados, con pesos distintos por tipo de bici. Fuente: `src/domain/scoring.ts`, `/metodologia/`.

## Comprador
- Persona en España que busca su primera bicicleta eléctrica, con presupuesto contenido. **Inferencia** a partir de los precios y del campo `idealPara`; no hay datos de usuarios que lo confirmen.

## Conversión
- Clic en un enlace de afiliado de Amazon. Fuente: indicado por el dueño; `src/lib/affiliate.ts`.

## Límites: lo que no se puede decir
- **No hay pruebas propias** (`pruebasPropias: false`). Nunca escribir «hemos probado».
- El confort no se mide ni se puntúa. Fuente: `src/domain/scoring.ts`.
- Los datos son los que publica el fabricante o la tienda. Si falta uno, se dice «no publicado».

## Competidores
- hibridosyelectricos.com, xataka.com/seleccion, ocu.org y climate.selectra.com. Fuente: indicados por el dueño.
- Ventaja posible frente a ellos: datos comparables de cada modelo y herramientas. **Propuesta**, sin validar.

## Cómo se añade una página
- Guía: entrada en `guias` de `src/data/ebg-data.ts` y su traducción en `src/data/ebg-data.en.ts`.
- Ranking: entrada en `mejores`, en los dos mismos archivos.
- El sitemap, la canónica, los hreflang y los datos estructurados salen solos (`src/app/sitemap.ts`, `src/lib/seo.ts`).
- Título de 60 caracteres como máximo; la marca se añade sola si cabe (`conMarca` en `src/lib/seo.ts`).

## Dudas de datos abiertas
- COLORWAY BK15: corregida de 39 a 23,8 kg el 2026-12-27. Es el peso neto que dan varias tiendas; colorwayebike.com solo publica el del envío (30,5 kg).
- Bodywel T16PRO: carga máxima corregida de 120 a 100 kg, la que publica bodywel.com. Algunas tiendas siguen indicando 120.
- Motores Shimano: su web bloquea la lectura automática. Las cifras de la guía salen de extractos de sus fichas oficiales en el buscador.
- HITWAY BK6SL1: el texto dice «par motor no publicado» y la ficha pone 55 Nm.
- Touroll J1/J2 ST: el texto dice que no publica el peso y la ficha pone 27 kg.
- `meta.mensajeEstado` dice «sin afiliación activa», pero hay enlaces con etiqueta de afiliado.
- Precios: desde el 2026-12-27 no se muestra ningún precio, descuento ni disponibilidad de una bici, por las políticas de Amazon Afiliados. No escribirlos en textos nuevos hasta tener la API.
- `/ofertas/` redirige de forma temporal (302) al catálogo hasta tener la API.
