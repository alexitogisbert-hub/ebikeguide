import type { FaqItem, IntentBlock } from "./seoContent";

/** Versión en inglés de seoContent.ts. Los datos de producto deben coincidir con los de allí. */

export const CATEGORY_TITLES_EN: Record<string, string> = {
  urbanas: "Best City Electric Bikes (2026) | eBikeGuide",
  plegables: "Best Light and Folding E-Bikes for the City (2026) | eBikeGuide",
  montana: "Affordable, Powerful Electric Mountain Bikes | eBikeGuide",
  trekking: "Best Trekking Electric Bikes for Long Rides (2026) | eBikeGuide",
  cargo: "Cargo Electric Bikes for Kids and Shopping (2026) | eBikeGuide",
};

export const CATEGORY_INTENT_CONTENT_EN: Record<string, IntentBlock[]> = {
  urbanas: [
    {
      heading: "Which is the best light city e-bike with good torque?",
      body: "In our catalogue, the ONESPORT OT07 matches the lightest weight in the category (24 kg) and has the highest torque of the three city bikes (65 Nm), for €729. The ENGWE P275 SE weighs the same (24 kg) but has less torque (42 Nm) and costs a little more (€899). If price is all that matters, the COLORWAY BK15 is the cheapest (€600), although it is also the heaviest (39 kg) and the manufacturer does not confirm its torque.",
    },
  ],
  trekking: [
    {
      heading: "Which is the best trekking e-bike for long rides with luggage?",
      body: "The Fischer Viator 4.2i stands out with 80 Nm of torque, the highest of the trekking bikes in the catalogue, ideal if you carry panniers or ride hilly routes. It costs €1,400, about twice as much as the Touroll J1/J2 ST (€699, 45 Nm), which is the most affordable option in this category if you do not need that much torque.",
    },
  ],
  cargo: [
    {
      heading: "Which cargo e-bike have we reviewed for kids or shopping?",
      body: "So far we have researched only one model in this category: the Fafrees FF20 CUV (€1,800), with full suspension, a 200 kg maximum load and a range of 100 to 140 km, made to carry weight steadily and not just to get around. We will add more models to this category as we research them.",
    },
  ],
  montana: [
    {
      heading: "Which is the best e-bike for steep hills?",
      body: "Torque (Nm) is what really decides how an e-bike responds on a climb, not nominal power, which is limited by law to 250 W in most cases. In our catalogue, the Antgooat Speedy 29\" stands out with 80 Nm of torque, the highest in the whole range, and is made specifically for hilly terrain.",
    },
    {
      heading: "Best electric mountain bikes under €1,000",
      body: "Right now we have no electric mountain bikes under €1,000 in the catalogue: a high-torque motor and good suspension have a cost that rarely drops below that level. The most affordable option we have researched in this category is the Antgooat Speedy 29\" (€1,299). If your budget is tighter, our city and folding bikes with good torque do come in under €1,000.",
    },
  ],
  plegables: [
    {
      heading: "Folding electric bikes that suit a car boot",
      body: "If you are going to keep it in the car boot or the hallway, weight and folded size matter more than range. The ADO Air20 Pro is the most compact in the catalogue with published measurements (85 × 48 × 67 cm folded) and weighs only 19 kg. The Legend Ebikes Siena folds to a similar size (86.5 × 79.8 × 46 cm) and weighs 21 kg. The Bodywel T16PRO is another light option at 20.8 kg, although its folded measurements are not published.",
    },
  ],
};

export const FAQ_GENERAL_EN: FaqItem[] = [
  {
    pregunta: "What is the real range of an electric bike?",
    respuesta:
      "It depends on the assistance level, your weight and the terrain. The manufacturer's figure usually comes from the most favourable test possible, and in real conditions (high assistance, hills, more weight) it is common to lose between 30% and 50% of it. In our catalogue, for example, the ENGWE EP-2 BOOST claims up to 120 km from 624 Wh, and the HITWAY BK6SL1 between 70 and 150 km from 562 Wh.",
    guiaHref: "/guias/como-elegir-la-autonomia-que-necesitas/",
  },
  {
    pregunta: "How should I look after my electric bike's battery?",
    respuesta:
      "Charge it between 20% and 80% day to day instead of always to 100%, do not leave it in the sun or in the car boot in summer, and if you will not ride for several weeks, store the battery at around 50-60% charge. A removable battery makes this much easier because you can keep it at home without leaving the whole bike outside.",
    guiaHref: "/guias/cuidados-basicos-bateria-e-bike/",
  },
  {
    pregunta: "Do I need insurance, a number plate or a licence for an electric bike in Spain?",
    respuesta:
      "Not if it is an approved EPAC (a motor of up to 250 W that stops assisting above 25 km/h): legally it counts as a normal bicycle, needs no number plate, compulsory insurance or helmet (although one is recommended), and can use bike lanes. All the two-wheeled models in this catalogue are of this type.",
    guiaHref: "/guias/normativa-e-bikes-espana/",
  },
];
