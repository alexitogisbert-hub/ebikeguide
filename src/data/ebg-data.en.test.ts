import { describe, expect, it } from "vitest";
import { EBG_DATA } from "./ebg-data";
import { ACCESORIOS_EN, BIKES_EN, CATEGORIAS_EN, GUIAS_EN, MEJORES_EN, NAV_EN, TRUST_ITEMS_EN } from "./ebg-data.en";

const ids = (items: Array<{ id: string }>) => items.map((i) => i.id).sort();

describe("traducción al inglés", () => {
  it("cubre todo el catálogo, sin sobrantes", () => {
    expect(Object.keys(BIKES_EN).sort()).toEqual(ids(EBG_DATA.bikes));
    expect(Object.keys(CATEGORIAS_EN).sort()).toEqual(ids(EBG_DATA.categorias));
    expect(Object.keys(GUIAS_EN).sort()).toEqual(ids(EBG_DATA.guias));
    expect(Object.keys(MEJORES_EN).sort()).toEqual(ids(EBG_DATA.mejores));
    expect(Object.keys(ACCESORIOS_EN).sort()).toEqual(ids(EBG_DATA.accesorios));
    expect(Object.keys(NAV_EN).sort()).toEqual(EBG_DATA.navLinks.map((n) => n.href).sort());
    expect(TRUST_ITEMS_EN).toHaveLength(EBG_DATA.trustItems.length);
  });

  it("traduce los campos opcionales y las listas completas de cada bici", () => {
    for (const bike of EBG_DATA.bikes) {
      const en = BIKES_EN[bike.id];
      expect(en.pros, bike.id).toHaveLength(bike.pros.length);
      expect(en.contras, bike.id).toHaveLength(bike.contras.length);
    }
  });

  it("tiene el motivo de cada ganadora, y las mismas preguntas y criterios", () => {
    for (const mejor of EBG_DATA.mejores) {
      const en = MEJORES_EN[mejor.id];
      expect(Object.keys(en.motivos).sort(), mejor.id).toEqual(mejor.ganadores.map((g) => g.bikeId).sort());
      expect(en.faq, mejor.id).toHaveLength(mejor.faq.length);
      expect(en.criterios, mejor.id).toHaveLength(mejor.criterios.length);
    }
  });
});
