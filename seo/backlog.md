# Pendientes

Orden según criterio propio (cercanía a la compra y esfuerzo). No hay datos de Search Console ni de volumen: reordenar cuando los haya.

## Decisión del dueño
1. **Conectar la Creators API de Amazon.** Es la única vía para volver a mostrar precios, ofertas y el filtro por precio. Hace falta una cuenta de Afiliados con aceptación definitiva y ventas cualificadas; solo puede darse de alta el titular (https://afiliados.amazon.es/creatorsapi/docs/en-us/onboarding/register-for-creators-api).
2. **Aclarar los datos contradictorios** de HITWAY BK6SL1 y Touroll J1/J2 ST (ver `context.md`).
3. **Desconectar los sitios de Netlify que sobran.** `ebikeguide.netlify.app` y `ebikeguidefioewf.netlify.app` sirven copias completas de la web. Su canónica apunta a ebikeguide.es, pero siguen siendo copias.
4. **Preguntar a Renfe si admite bicicletas eléctricas.** Sus páginas de bicicletas no las mencionan.

## Mantenimiento
5. **Guía de ayudas.** Revisarla cuando Barcelona abra la convocatoria, prevista para principios de 2027, en marzo por si el Ayuntamiento de Madrid convoca Cambia 360 2027 (la de 2026 se publicó el 19 de marzo), y cada tres meses. Buscar si se publican las condiciones de la ayuda estatal del Real Decreto-ley 1/2025.
6. **Precios internos.** La nota, el test y los rankings por precio usan precios orientativos sin confirmar. Revisar a mano primero COLORWAY BK15, ENGWE P275 SE, Nilox X8 Plus y Fischer Viator 4.2i.

## Mejoras
7. Revisar la puntuación cuando falta un dato: hoy no resta. La COLORWAY BK15 empata con la mejor urbana (9) sin par motor publicado.
8. Los rankings muestran un recuadro vacío donde falta la imagen de cabecera.
9. `/bicicletas-electricas/` y su versión inglesa se generan en cada visita por el filtro `?categoria=`. El 2026-12-28 tardaron 3-4 s en la primera petición y 0,2-0,5 s en las siguientes. Hacerlas estáticas.
10. **Coste de cargar la bici.** Añadirlo a la calculadora de autonomía, no como página nueva: Repsol, Brújula Bike y Selectra ya responden a la pregunta general. Lo que podemos aportar es el coste por modelo. Falta una fuente oficial del precio de la luz.
11. **ENGWE P275 SE vs ONESPORT OT07.** Prioridad baja: el 2026-12-28 el buscador no devolvió ninguna comparativa de las dos, y no hay datos de que se busque.
12. Actualizar `meta.mensajeEstado` («sin afiliación activa»).
