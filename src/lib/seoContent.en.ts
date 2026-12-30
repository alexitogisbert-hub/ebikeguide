import type { FaqItem, IntentBlock } from "./seoContent";

/** Versión en inglés de seoContent.ts. Los datos de producto deben coincidir con los de allí. */

export const CATEGORY_TITLES_EN: Record<string, string> = {
  urbanas: "City Electric Bikes: Models and Specs",
  plegables: "Folding Electric Bikes: Models and Specs",
  montana: "Electric Mountain Bikes: Models and Specs",
  trekking: "Trekking Electric Bikes: Models and Specs",
  cargo: "Cargo Electric Bikes: Models and Specs",
};

export const CATEGORY_INTENT_CONTENT_EN: Record<string, IntentBlock[]> = {
  urbanas: [
    {
      heading: "Weight and torque of the city e-bikes",
      body: "All three weigh almost the same, about 24 kg, so what sets them apart is the motor and the battery. The ONESPORT OT07 has a mid-drive motor and the highest torque (65 Nm). The ENGWE P275 SE has less torque (42 Nm) but the longest claimed range, up to 120 km. For the COLORWAY BK15, the manufacturer does not publish the torque, and the weight comes from shops, not from the brand.",
    },
  ],
  trekking: [
    {
      heading: "Torque of the trekking e-bikes",
      body: "The Fischer Viator 4.2i has 80 Nm of torque, the highest of the trekking bikes in the catalogue, useful if you carry panniers or ride hilly routes. The Touroll J1/J2 ST has 45 Nm and is the entry-level option in this category if you do not need that much.",
    },
  ],
  cargo: [
    {
      heading: "Which cargo e-bike have we reviewed for kids or shopping?",
      body: "So far we have researched only one model in this category: the Fafrees FF20 CUV, with full suspension, a 200 kg maximum load and a range of 100 to 140 km, made to carry weight steadily and not just to get around. We will add more models to this category as we research them.",
    },
  ],
  montana: [
    {
      heading: "Which is the best electric mountain bike we have analysed?",
      body: "So far we have analysed only one: the Antgooat Speedy 29\", with a removable 720 Wh battery, 80 Nm of torque, hydraulic brakes and a suspension fork. One model does not make a ranking; when we add more, we will compare them here.",
    },
    {
      heading: "Do you need full suspension?",
      body: "Only if the terrain is technical or the descents are demanding. For tracks and paths, a hardtail with a good front fork is usually enough.",
    },
    {
      heading: "The figure to check for hills: torque",
      body: "Torque (Nm) is what really decides how an e-bike responds on a climb, not nominal power, which is limited by law to 250 W in most cases. In our catalogue, the Antgooat Speedy 29\" has 80 Nm of torque, the highest figure in the catalogue, level with the Fischer Viator 4.2i trekking bike.",
    },
    {
      heading: "Are there electric mountain bikes under €1,000?",
      body: "Right now we have no electric mountain bikes under €1,000 in the catalogue: a high-torque motor and good suspension have a cost that rarely drops below that level. The most affordable option we have researched in this category is the Antgooat Speedy 29\". If your budget is tighter, our city and folding bikes with good torque do usually come in under €1,000. These are indicative prices, so check them at the shop.",
    },
  ],
  plegables: [
    {
      heading: "Folded size and weight of the folding e-bikes",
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
    pregunta: "Do I need a helmet, insurance, a number plate or a licence for an electric bike in Spain?",
    respuesta:
      "If it is an EPAC (a motor of up to 250 W that stops helping before 25 km/h or when you stop pedalling), you need no number plate, compulsory insurance or licence, and you can use bike lanes. A helmet has been compulsory since 1 October 2026 on interurban roads, and on every road for under-16s and for people who ride for work. In town, for everyone else, it is only recommended.",
    guiaHref: "/guias/normativa-e-bikes-espana/",
    fuente: { titulo: "Royal Decree 518/2026 in the BOE (in Spanish)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889" },
  },
];
