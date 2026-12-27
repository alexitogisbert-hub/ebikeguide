import type { Accesorio, Bike, Categoria, Guia, Mejor } from "./ebg-data";

/**
 * Textos en inglés del catálogo. Solo lo que cambia con el idioma: precios, medidas, fotos,
 * enlaces y puntuaciones salen siempre de ebg-data.ts. Si añades o cambias un texto allí,
 * actualiza aquí el mismo `id`; lo que falte se muestra en español (y lo avisa el test
 * ebg-data.en.test.ts).
 */

type BikeTexto = Pick<
  Bike,
  "motor" | "mejorPara" | "idealPara" | "noEsPara" | "porQue" | "analisis" | "pros" | "contras" | "imagenPlaceholder"
> &
  Partial<Pick<Bike, "modelo" | "cambios" | "frenos" | "suspension" | "tallas" | "dimensiones">>;

export const BIKES_EN: Record<string, BikeTexto> = {
  b01: {
    motor: "250 W hub motor",
    cambios: "7-speed",
    frenos: "Dual disc",
    suspension: "Front fork",
    tallas: ["One size"],
    mejorPara: "The cheapest city bike in our catalogue, with a 540 Wh battery and a 40-80 km range.",
    idealPara: "A first city e-bike on a very tight budget.",
    noEsPara: "Anyone who wants a light bike: at 39 kg with a steel frame, it is one of the heaviest in the catalogue.",
    porQue: "€600 with a 540 Wh battery, 7 speeds, disc brakes, front suspension and lights.",
    analisis:
      "This is the cheapest city bike in the catalogue (€600) and it comes with a 540 Wh battery (36V 15Ah) and an estimated range of 40 to 80 km depending on conditions. It has 26 × 2.125\" wheels, a high-carbon steel frame, 7 speeds, disc brakes and a front suspension fork. It weighs 39 kg, the heaviest of the city bikes, a direct result of the steel frame. Maximum load is 120 kg. A pump, a multifunction LCD display and front and rear lights are included.",
    pros: [
      "€600, the cheapest city bike in the catalogue",
      "540 Wh battery with an estimated range of 40-80 km",
      "120 kg maximum load and 26\" wheels for stability",
    ],
    contras: [
      "39 kg, one of the heaviest in the catalogue: high-carbon steel frame",
      "Torque not published; disc brakes not specified as hydraulic or mechanical",
      "No confirmation that the battery is removable",
    ],
    imagenPlaceholder: "Blue COLORWAY BK15 parked next to a city bike lane",
  },
  b02: {
    motor: "250 W rear hub motor, 42 Nm",
    cambios: "Shimano 7-speed",
    frenos: "Hydraulic",
    suspension: "Front fork, sprung seatpost",
    mejorPara: "Good range for the price without being the cheapest in the catalogue.",
    idealPara: "Anyone who puts range and hydraulic brakes first at city-bike prices.",
    noEsPara: "Anyone who wants a mid-drive motor: this one has a rear hub motor.",
    porQue: "42 Nm of torque and hydraulic brakes for €899, with a claimed range of up to 120 km.",
    analisis:
      "This is the city bike with the longest claimed range in the catalogue (up to 120 km). It has a 42 Nm rear hub motor with a torque sensor, Shimano 7-speed gears, hydraulic brakes and double suspension (front fork and sprung seatpost). It weighs 24 kg and measures 183 × 68 × 150 cm assembled. Maximum load is 120 kg. A tool kit is included.",
    pros: [
      "Claimed range of up to 120 km, the longest of the city bikes",
      "Hydraulic brakes and Shimano 7-speed gears",
      "42 Nm with a torque sensor and a 120 kg maximum load",
      "Double suspension: front fork and sprung seatpost",
    ],
    contras: ["Rear hub motor, not mid-drive"],
    imagenPlaceholder: "ENGWE P275 SE parked next to a city bike lane",
  },
  b03: {
    motor: "250 W mid-drive motor, 65 Nm",
    cambios: "7-speed",
    frenos: "Hydraulic, 160 mm",
    suspension: "Front fork",
    mejorPara: "The lowest entry price in the catalogue with hydraulic brakes.",
    idealPara: "A very tight budget without giving up hydraulic brakes.",
    noEsPara: "Anyone who wants a battery figure that every source agrees on.",
    porQue: "One of the lowest prices we found (from €729) for a mid-drive motor with 65 Nm of torque.",
    analisis:
      "One of the cheapest bikes we researched (€729-976 depending on the offer), and it has a mid-drive motor with 65 Nm of torque, the highest of the three city bikes. It comes with 7 speeds, 160 mm hydraulic brakes and a front suspension fork. Mudguards, rear rack, lights, pump, horn and tool kit are included. It weighs 24 kg and measures 190 × 67 × 105 cm. Maximum load is 120 kg.",
    pros: [
      "One of the lowest prices in the catalogue",
      "65 Nm mid-drive motor, the highest torque of the city bikes",
      "Hydraulic brakes, 7 speeds and a confirmed weight (24 kg)",
    ],
    contras: [
      "374 Wh battery, the smallest of the three city bikes",
      "Front suspension with no confirmed brand",
    ],
    imagenPlaceholder: "ONESPORT OT07 parked outside an apartment building",
  },
  b04: {
    motor: "250 W hub motor, 55 Nm",
    cambios: "7-speed",
    frenos: "Mechanical disc",
    suspension: "Front fork",
    tallas: ["One size"],
    mejorPara: "Anyone who wants a long-range folding bike with practical extras (rack + bag) at a good price.",
    idealPara: "Daily commutes and long rides where a wide range (70-150 km) makes the difference.",
    noEsPara: "Anyone who puts weight first: 29 kg is a lot to carry upstairs.",
    porQue: "The widest claimed range of the folding bikes in the catalogue (70-150 km), with a 562 Wh battery for €800.",
    analisis:
      "A folding 20\" aluminium frame with a 250 W motor, a removable 562 Wh battery (36 V / 15.6 Ah) and a claimed range of 70-150 km. It has mechanical disc brakes, front suspension, 7 speeds and a 120 kg maximum load. A front rack, rear bag, app control, LCD display and IP54 protection are included. It weighs 29 kg.",
    pros: [
      "Very long claimed range (70-150 km) from 562 Wh",
      "Removable battery and a moderate price (€800)",
      "Practical extras included: rack, bag, pump and lock",
    ],
    contras: ["29 kg: heavy for a folding bike", "Mechanical disc brakes, not hydraulic", "Torque not published by the manufacturer"],
    imagenPlaceholder: "Black HITWAY BK6SL1 folded next to a carry bag",
  },
  b05: {
    motor: "250 W Bafang hub motor, 50 Nm",
    cambios: "Bafang automatic internal 2-speed",
    frenos: "Hydraulic disc",
    suspension: "Adjustable front fork with lockout",
    tallas: ["One size"],
    dimensiones: "85 × 48 × 67 cm (folded)",
    mejorPara: "A light folding bike with belt drive, NFC and a high-quality finish.",
    idealPara: "Combining train or metro with cycling, where every kilo counts and zero drivetrain maintenance is a plus.",
    noEsPara: "Anyone who puts long range above everything: 100 km claimed, with no details of the test conditions.",
    porQue: "19 kg with a carbon belt drive, 50 Nm Bafang motor with torque sensor, IPS display with NFC, and IPX6.",
    analisis:
      "The 2026 version of the Air20 Pro. At 19 kg it is one of the lightest folding bikes in the catalogue. It has a 50 Nm Bafang hub motor with a torque sensor and an automatic internal 2-speed gearbox. The drive is a carbon-fibre belt, so there is no chain to oil. The 2.4\" colour IPS display unlocks by NFC, and the bike is certified IPX6 (display IPX7). It has hydraulic disc brakes and an adjustable fork with lockout. Folded, it measures 85 × 48 × 67 cm. A folding front basket and a rear rack with the MIK system are included.",
    pros: [
      "19 kg, one of the lightest folding bikes in the catalogue",
      "Carbon-fibre belt drive, no chain to oil",
      "50 Nm Bafang motor with torque sensor and automatic internal 2-speed gears",
      "IPS display with NFC, IPX6, and MIK basket and rack included",
    ],
    contras: ["Claimed range (100 km) with no details of the test conditions", "Hub motor, not mid-drive"],
    imagenPlaceholder: "ADO Air20 Pro folded on a train platform",
  },
  b06: {
    motor: "250 W MAHLE rear hub motor, 40 Nm",
    cambios: "Shimano 7-speed",
    frenos: "Hydraulic disc",
    tallas: ["One size"],
    dimensiones: "163 × 59 × 113 cm; folded 86.5 × 79.8 × 46 cm",
    mejorPara: "A leisure folding bike with 24\" wheels, classic looks and Spanish manufacturing.",
    idealPara: "Anyone who wants a comfortable folding bike for city rides, with large 24\" wheels, mudguards and a rear rack included.",
    noEsPara: "Anyone who wants the most compact or lightest folding bike: with 24\" wheels and 21 kg, it is not the easiest to carry upstairs.",
    porQue: "A 24\" folding bike with hydraulic brakes, Shimano 7-speed gears, the MAHLE SmartBike system, a 470 Wh battery and IP67 connectors for €1,400.",
    analisis:
      "A leisure folding bike with 24-inch wheels, the largest of the folding bikes in the catalogue, which makes it more stable and comfortable than the usual 20\" models. It has a 250 W MAHLE rear hub motor with 40 Nm and a speed sensor, Shimano 7-speed gears and hydraulic disc brakes. The 6061 T6 aluminium frame folds in 5 seconds: it measures 163 × 59 × 113 cm assembled and 86.5 × 79.8 × 46 cm folded. It weighs 21 kg. Spanninga Kendo+ 30 LUX LED lights, mudguards, a kickstand, a rear rack compatible with a child seat (up to 27 kg) and a KLICKfix mount are included. The connectors are waterproof to IP67, and the MAHLE SmartBike system has a Bluetooth app. Made by a company in Barcelona.",
    pros: [
      "24\" wheels, the largest of the folding bikes in the catalogue",
      "Fully equipped: 30 LUX LED lights, mudguards and KLICKfix rack",
      "Hydraulic disc brakes and Shimano 7-speed gears",
      "Removable 470 Wh battery with a claimed range of up to 90 km",
    ],
    contras: [
      "21 kg and 86.5 × 79.8 × 46 cm folded: not the most compact to carry",
      "Speed sensor, not torque: the assistance does not adapt to how hard you pedal",
      "No suspension, only the cushioning of the balloon tyres",
    ],
    imagenPlaceholder: "White Legend Siena folding bike next to a city doorway",
  },
  b08: {
    motor: "250 W brushless rear hub motor, 80 Nm",
    cambios: "7-speed",
    frenos: "Hydraulic disc",
    suspension: "Front fork",
    tallas: ["One size"],
    mejorPara: "720 Wh, 80 Nm of torque and hydraulic brakes for €1,299: a lot of e-MTB for the price.",
    idealPara: "Riders 170-195 cm tall who want a 29\" e-MTB with a large removable battery.",
    noEsPara: "Anyone who wants full suspension or a mid-drive motor: it has a front fork and a hub motor.",
    porQue: "80 Nm, a removable 720 Wh battery, hydraulic brakes and mudguards included, for €1,299.",
    analisis:
      "A 29\" e-MTB with 80 Nm of torque (rear hub motor) and a removable 720 Wh battery, which gives a claimed range of up to 120 km in a low assistance mode. It weighs 31 kg. Hydraulic disc brakes, 7 speeds, front suspension, mudguards and LED lights are included. It comes in grey and green and suits riders from 170 to 195 cm. The brand is less well known, but the price is competitive for what it offers.",
    pros: [
      "Removable 720 Wh battery, the largest among the e-MTBs in the catalogue",
      "80 Nm of torque, powerful on climbs",
      "Hydraulic disc brakes and mudguards included",
    ],
    contras: [
      "31 kg, one of the heaviest in the catalogue",
      "Front suspension only, no rear shock",
      "Little-known brand (Antgooat), with less after-sales support than established ones",
    ],
    imagenPlaceholder: "Antgooat Speedy 29 on a mountain trail",
  },
  b09: {
    motor: "250 W brushless",
    cambios: "Shimano 7-speed",
    frenos: "Mechanical disc",
    suspension: "Rigid",
    tallas: ["One size"],
    mejorPara: "Anyone who wants a 20\" folding fat bike with a removable battery from a European brand for under €1,000.",
    idealPara: "City trips and unpaved paths, where the 20\" × 4\" fat tyres give extra grip.",
    noEsPara: "Anyone who needs suspension: the frame is rigid.",
    porQue: "20\" × 4\" fat tyres, a removable 468 Wh battery, a folding alloy-steel frame and Shimano 7-speed gears for €999.",
    analisis:
      "A 20\" × 4\" folding fat bike with a 250 W motor and a removable 468 Wh battery (36 V / 13 Ah). It has a folding alloy-steel frame, mechanical disc brakes, Shimano 7-speed gears, front and rear LED lights with a brake light, an LCD display with 5 assistance modes, a rear rack and IP54 protection. It weighs 24 kg according to the manufacturer (Nilox, an Italian brand). It has no suspension.",
    pros: [
      "20\" × 4\" fat tyres for grip on paths",
      "Removable 468 Wh battery and folding frame",
      "Shimano 7-speed gears, LED lights with brake light, LCD display",
    ],
    contras: ["Rigid frame: no front or rear suspension", "Mechanical disc brakes, not hydraulic", "Torque not published"],
    imagenPlaceholder: "Vanilla-coloured Nilox X8 Plus folded next to a luggage rack",
  },
  b10: {
    motor: "250 W, 45 Nm",
    frenos: "Disc",
    suspension: "Front fork",
    mejorPara: "Entry-level trekking with 45 Nm of torque and disc brakes for €699.",
    idealPara: "A first trekking/city e-bike on a tight budget, with a removable battery.",
    noEsPara: "Anyone who needs full technical data: the manufacturer publishes very little.",
    porQue: "€699 with 45 Nm of torque, a removable 15.6 Ah battery, disc brakes and a claimed range of 100 km.",
    analisis:
      "A trekking/city bike that arrived on Amazon in July 2026, with a 250 W motor and 45 Nm of torque. It has a removable 15.6 Ah battery (the voltage is not listed, so we cannot confirm the Wh) and a claimed range of 100 km, plus disc brakes and a front suspension fork. The manufacturer's listing is very brief: it does not give the weight, frame material, wheel size, gears or exact motor type. 2026 model (J1/J2 ST) with a step-through frame.",
    pros: [
      "€699 with 45 Nm of torque and disc brakes",
      "Removable 15.6 Ah battery with a claimed range of 100 km",
      "2026 model, new on Amazon",
    ],
    contras: [
      "Very brief listing: no weight, gears, wheel size or battery Wh",
      "Motor type (hub or mid-drive) not specified",
      "Not enough reviews to judge long-term reliability",
    ],
    imagenPlaceholder: "Green Touroll J1 on a cycle-touring route",
  },
  b11: {
    motor: "250 W brushless rear hub motor, 38 Nm",
    frenos: "Dual mechanical disc",
    suspension: "Front fork + central shock",
    mejorPara: "Last-mile city trips and public transport: ultra-compact, with 14\" wheels and 20.8 kg.",
    idealPara: "Anyone who needs an e-bike that folds completely, handlebar included, fits on public transport and costs under €450.",
    noEsPara: "Anyone riding long distances: with 360 Wh and 14\" wheels, it is made for short trips.",
    porQue: "€430 with a 360 Wh battery, a full fold including the handlebar, a 4.5\" display and only 20.8 kg.",
    analisis:
      "A 14\" mini folding bike with a 250 W rear hub motor. At this price (€430) and size, do not expect a climber: it is made for short, flat trips, not for hills with a load. The 360 Wh battery gives an estimated range of 35-45 km depending on assistance, enough for the last mile. It weighs 20.8 kg, and both the handlebar and the frame fold, which makes it easier to take on the metro or bus. Dual mechanical disc brakes, a front fork with a central shock, built-in lights and a 4.5\" LED display are included. Maximum load is 120 kg. Recommended rider height: 140-185 cm.",
    pros: [
      "€430, one of the lowest prices in the catalogue",
      "20.8 kg with a full fold, handlebar included",
      "14\" wheels and a mini format, ideal for the last mile and public transport",
    ],
    contras: [
      "Low torque and 14\" wheels: not made for hills or long distances",
      "35-45 km range, the shortest in the catalogue",
      "Mechanical disc brakes, not hydraulic",
    ],
    imagenPlaceholder: "Bodywel T16PRO folded next to a metro entrance",
  },
  b12: {
    motor: "250 W brushless rear hub motor, 55 Nm",
    cambios: "7-speed",
    frenos: "Mechanical disc, 180 mm",
    suspension: "Front fork",
    tallas: ["One size"],
    mejorPara: "A folding fat bike with a torque sensor and 624 Wh: a lot of battery for a 20\" folding bike.",
    idealPara: "Anyone who wants a sturdy folding bike with wide 20×4.0\" tyres for city streets and paths.",
    noEsPara: "Anyone who wants the lightest folding bike: at 30 kg it is heavier than a standard city folder.",
    porQue: "Torque sensor (not speed), 624 Wh battery, 20×4.0\" fat tyres and a folding frame, for €1,049.",
    analisis:
      "The EP-2 BOOST is a 20×4.0\" folding fat bike with a torque sensor, which is unusual for folding bikes at this price. With a 624 Wh battery and 55 Nm of torque, it offers more range and power than most folding bikes in the catalogue, in exchange for more weight (30 kg). It has 180 mm mechanical disc brakes, a 6061 aluminium frame and 7 speeds. There is no throttle, but there is a boost button for occasional extra assistance.",
    pros: [
      "Torque sensor, unusual for folding bikes in this price range",
      "624 Wh battery, with a claimed range of up to 120 km",
      "20×4.0\" fat tyres for stability on different surfaces",
    ],
    contras: [
      "30 kg, heavy for a folding bike (hard to carry upstairs)",
      "Mechanical disc brakes, not hydraulic",
      "Generic 7-speed gears, not confirmed as Shimano",
    ],
    imagenPlaceholder: "ENGWE EP-2 BOOST folded next to a car boot",
  },
  b13: {
    motor: "250 W rear hub motor, 75 Nm",
    cambios: "Shimano 7-speed",
    frenos: "Hydraulic disc",
    suspension: "60 mm front fork + 15 mm rear shock",
    tallas: ["One size"],
    dimensiones: "190 × 67 × 120 cm (unfolded), 190 × 50 × 85 cm (handlebar folded)",
    mejorPara: "A compact two-wheeled cargo bike with a torque sensor, full suspension and IPX5.",
    idealPara: "Anyone who wants an easy-to-handle cargo bike with wide tyres, a front basket and a rear child seat.",
    noEsPara: "Anyone who needs a mid-drive motor: this one has a rear hub motor.",
    porQue: "Dual battery with 1,152 Wh in total, 75 Nm of torque, full suspension, Shimano 7-speed gears and a folding handlebar.",
    analisis:
      "A family longtail cargo bike with a dual battery (576 Wh × 2 = 1,152 Wh in total), 20×3.0\" fat tyres, full suspension (60 mm fork + 15 mm rear shock) and a torque sensor. A front basket (36×32×16 cm) and a rear child seat (72.5×42.5×21 cm) are included. It has hydraulic disc brakes, Shimano 7-speed gears, IPX5 and a 200 kg maximum load, and suits riders from 160 to 200 cm. At 38 kg it is heavy, but that fits its purpose of carrying a family.",
    pros: [
      "Dual battery with 1,152 Wh in total (576 × 2), the largest capacity in the catalogue",
      "Torque sensor, full suspension and hydraulic brakes",
      "Rear child seat and front basket included",
    ],
    contras: ["Rear hub motor (75 Nm), not mid-drive", "38 kg, heavy to move around without assistance"],
    imagenPlaceholder: "Fafrees FF20 CUV with wide tyres on a residential street",
  },
  b14: {
    motor: "Rear hub motor with differential, 65 Nm",
    cambios: "Single speed",
    frenos: "Hydraulic disc, 180 mm + parking brake (triple)",
    suspension: "Front fork + rear shock (full suspension)",
    tallas: ["One size"],
    mejorPara: "Anyone who needs the stability of a tricycle rather than a two-wheeled bike.",
    idealPara: "Load and stability over lightness: you do not have to balance to keep it upright.",
    noEsPara: "Anyone looking for a two-wheeled bike: this is a tricycle, with the space and turning limits that involves.",
    porQue: "A folding tricycle with a rear differential, a removable 874 Wh battery, a parking brake and a 180 kg maximum load.",
    analisis:
      "This is a 3-wheeled TRICYCLE, not a 2-wheeled bike. We say so clearly because it completely changes how you ride, park and transport it compared with the rest of the catalogue. It has a rear hub motor with a speed differential (the rear wheels turn independently), 65 Nm of torque and a removable 874 Wh battery (48 V / 18.2 Ah) with a claimed range of 65-115 km. It has full suspension and 180 mm hydraulic disc brakes with a triple braking system and a parking brake, 20\" × 3\" fat tyres and a folding aluminium frame. A basket, mudguards, indicators, warning lights, a rear-view mirror and an electronic horn are included, along with a colour LCD display with 5 assistance levels. It weighs 40 kg and carries up to 180 kg.",
    pros: [
      "Tricycle stability with a rear differential: no balancing needed",
      "Parking brake and triple hydraulic braking system",
      "Removable 874 Wh battery with a 65-115 km range",
    ],
    contras: [
      "It is a tricycle, not a two-wheeled bike: it takes up more space and turns differently",
      "40 kg, the heaviest in the catalogue",
      "€2,399, the most expensive in the catalogue",
    ],
    imagenPlaceholder: "Blue Fafrees F20 Mate folding electric tricycle parked on a pavement",
  },
  b15: {
    motor: "Bafang M400 mid-drive motor, 80 Nm",
    frenos: "Shimano hydraulic disc",
    suspension: "SR Suntour NEX E25 75 mm front fork, sprung seatpost",
    mejorPara: "High torque (80 Nm) and good range in a trekking bike with a Bafang M400 mid-drive motor.",
    idealPara: "Anyone who puts high torque and Shimano 9-speed gears first, for long rides and hills.",
    noEsPara: "Anyone who wants a light e-bike: at 30 kg it is one of the heaviest in the catalogue.",
    porQue: "80 Nm Bafang M400 mid-drive motor and a 522 Wh battery with a claimed range of 120 km, plus a Bafang LCD display and a USB port.",
    analisis:
      "A German trekking bike with an 80 Nm Bafang M400 mid-drive motor, level with the Antgooat Speedy 29 for the highest torque in the catalogue, and a claimed range of 120 km from a removable 522 Wh battery. It has Shimano 1×9 gears, Shimano hydraulic disc brakes, a 75 mm SR Suntour NEX E25 fork and a sprung seatpost. The Bafang LCD 1050 display has CAN Bus and a USB port for charging devices. It weighs 30 kg and carries up to 150 kg. Dimensions: 188 × 26 × 126 cm.",
    pros: [
      "80 Nm Bafang M400 mid-drive motor, confirmed by the manufacturer",
      "Claimed range of 120 km with a removable 522 Wh battery",
      "Shimano 1×9 gears and Shimano hydraulic disc brakes",
    ],
    contras: ["30 kg, one of the heaviest in the catalogue", "Around €1,400, currently out of stock on Amazon"],
    imagenPlaceholder: "Fischer Viator 4.2i with panniers on a trekking route",
  },
};

export const CATEGORIAS_EN: Record<string, Pick<Categoria, "nombre" | "nombreCompleto" | "claim" | "imagenPlaceholder">> = {
  urbanas: { nombre: "City", nombreCompleto: "City e-bikes", claim: "For everyday city riding", imagenPlaceholder: "City cyclist on an e-bike crossing a bike lane" },
  plegables: { nombre: "Folding", nombreCompleto: "Folding e-bikes", claim: "They fold and fit anywhere", imagenPlaceholder: "Folding e-bike next to a backpack on a train platform" },
  montana: { nombre: "Mountain", nombreCompleto: "Mountain e-bikes", claim: "Motor and suspension for the mud", imagenPlaceholder: "Mountain e-bike climbing a forest trail" },
  trekking: { nombre: "Trekking", nombreCompleto: "Trekking e-bikes", claim: "Long rides with luggage", imagenPlaceholder: "Trekking e-bike with panniers on a gravel route" },
  cargo: { nombre: "Cargo", nombreCompleto: "Cargo e-bikes", claim: "Carry kids or shopping without breaking a sweat", imagenPlaceholder: "Cargo e-bike carrying children" },
};

export const GUIAS_EN: Record<string, Pick<Guia, "categoria" | "titulo" | "tituloSeo" | "resumen" | "cuerpo" | "fuentes" | "imagenPlaceholder">> = {
  "guia-motores-bosch-shimano-yamaha": {
    categoria: "Comparisons",
    titulo: "Bosch vs Shimano vs Yamaha: which e-bike motor to choose in 2026",
    tituloSeo: "Bosch vs Shimano vs Yamaha: Which E-Bike Motor?",
    resumen:
      "We compare the torque, weight, noise and real range of the three most common motors on the market, so you know which one suits the way you ride.",
    imagenPlaceholder: "Close-up of three different e-bike motors mounted on frames",
    cuerpo: [
      "The motor is the first thing brands advertise and the last thing people really understand. There are two families: mid-drive motors, mounted at the bottom bracket, and hub motors, in the front or rear wheel. The difference is not just where they sit: it changes how the weight is distributed, how the bike responds on a climb and how hard you can push it.",
      "A mid-drive motor measures the torque you put into the pedals and multiplies it, so the assistance feels natural and grows with your effort. It is the standard on mid- to high-end bikes (trekking, mountain and many premium city bikes), and it is what the Fischer Viator 4.2i and the ONESPORT OT07 in this catalogue have.",
      "A hub motor is simpler and cheaper to make, which is why it dominates entry-level e-bikes. It pushes with less subtlety, often based on speed rather than pedalling torque, and adds unsprung weight to the wheel. It is what the ADO Air20 Pro uses: it does the job on the flat, and you notice the difference more on hills.",
      "Torque (Nm) matters more than nominal power, which in the EU is limited to 250 W in most cases. An 80 Nm motor like the one on the Antgooat Speedy 29 pulls well on a climb; 40-50 Nm on a light bike is enough because there is less weight to move.",
      "Our practical advice: if you are going to carry weight, climb hills regularly or ride more than 40 km at a time, go for a mid-drive motor with high torque. If your rides are flat and short and price comes first, a hub motor does the job and makes the bike noticeably cheaper.",
    ],
  },
  "guia-autonomia-necesaria": {
    categoria: "Buying guide",
    titulo: "How to choose the range you really need on your e-bike",
    tituloSeo: "How to Choose the Right E-Bike Range",
    resumen:
      "The advertised range almost never matches the real one. We explain what reduces it and how many Wh you need for your route.",
    imagenPlaceholder: "E-bike battery indicator shown on a central display",
    cuerpo: [
      "The range on a spec sheet usually comes from the most favourable test possible: minimum assistance, flat ground and a light rider. In real conditions (high assistance, hills, more weight) it is common to lose between 30% and 50% of that figure.",
      "What really decides how far you will go is the relationship between the battery's Wh and the average consumption of your route in Wh/km. Our range calculator uses a simplified model (a base of 8.5 Wh/km, adjusted for weight, terrain and assistance level) to give a realistic range instead of a single optimistic figure.",
      "As a reference from this catalogue: the ENGWE EP-2 BOOST claims up to 120 km from 624 Wh; the HITWAY BK6SL1 claims between 70 and 150 km from 562 Wh. The difference is not just the battery: the assistance level you use changes real consumption dramatically.",
      "A rule of thumb: work out your usual trip in km, double it if you tend to use high assistance or there are hills, and look for a bike whose minimum range covers that number without regularly draining the battery below 20%.",
    ],
  },
  "guia-cuidado-bateria": {
    categoria: "Maintenance",
    titulo: "Basic e-bike battery care to make it last longer",
    tituloSeo: "How to Look After Your E-Bike Battery",
    resumen: "Temperature, charging cycles and winter storage: the habits that do most to extend the life of a lithium battery.",
    imagenPlaceholder: "Removable e-bike battery charging on a workshop table",
    cuerpo: [
      "E-bike batteries are lithium-ion, and they wear out through charging cycles and temperature, not only with time. Charging between 20% and 80% day to day, instead of always to 100%, reduces chemical stress and extends their life.",
      "Heat is the main enemy: do not leave the battery charging in the sun or keep it in a car boot in summer. Intense cold reduces the range temporarily, but it does not damage the battery the way heat does.",
      "For long storage (more than a few weeks without riding), leave the battery at around 50-60% charge in a cool, dry place, neither completely empty nor completely full.",
      "A removable battery, like the one on the ADO Air20 Pro, the ENGWE P275 SE or the Fischer Viator 4.2i, makes this easier because you can keep it at home instead of leaving the whole bike outside with the battery on.",
    ],
  },
  "guia-normativa-espana": {
    categoria: "Regulations",
    titulo: "E-bike laws in Spain (2026): helmet, insurance and number plate",
    tituloSeo: "E-Bike Laws in Spain (2026): Helmet and Insurance",
    resumen:
      "Helmet, insurance, number plate and minimum age for e-bikes (EPAC), S-pedelecs and e-scooters in Spain, with the 2026 changes and links to the official gazette.",
    imagenPlaceholder: "Bike lane road sign next to a parked e-bike",
    cuerpo: [
      "A pedal-assisted electric bike (EPAC, up to 250 W and 25 km/h) needs no number plate, compulsory insurance or licence in Spain. A helmet has been compulsory since 1 October 2026 for everyone on interurban roads, and on every road for under-16s and for people who ride for work.",
      { h2: "EPAC, S-pedelec and e-scooter: what the law requires" },
      {
        tabla: {
          cabecera: ["", "Electric bike (EPAC)", "S-pedelec (up to 45 km/h)", "E-scooter (VMP)"],
          filas: [
            ["What it is", "A cycle with pedals and a motor of up to 250 W that stops helping before 25 km/h or when you stop pedalling", "A moped", "A single-seat vehicle driven only by an electric motor, from 6 to 25 km/h"],
            ["Helmet", "Compulsory on interurban roads; on every road if you are under 16 or ride for work", "Compulsory and type-approved on every road", "Compulsory"],
            ["Insurance", "Not compulsory", "Compulsory", "Compulsory for “light personal vehicles”"],
            ["Number plate", "No", "Yes", "No plate, but it must be registered with the DGT and carry an ID label"],
            ["Licence", "No", "AM licence or higher", "No"],
            ["Minimum age", "No general minimum age", "15 (AM licence)", "15"],
            ["Bike lanes", "Yes", "Only where signs allow it", "In town, depending on local by-laws; elsewhere, only on cycle routes or roads closed to motor traffic"],
          ],
        },
      },
      { h2: "When a helmet is compulsory on an electric bike" },
      "Royal Decree 518/2026 changed article 118 of Spain's General Traffic Regulations. Since 1 October 2026, the rider and any passengers on a bicycle must wear an approved or certified helmet, properly fastened, in these cases:",
      {
        lista: [
          "On interurban roads, whatever your age. The previous exceptions no longer apply: the decree removes them.",
          "On every type of road, including in town, if you are under 16.",
          "On urban roads and through-roads, if you use the bicycle for work, for example as a courier.",
        ],
      },
      "If you are 16 or over and ride in town, and it is not your job, a helmet is not compulsory. We still recommend one.",
      { h2: "Insurance and number plate: why an EPAC does not need them" },
      "Law 5/2025 created compulsory insurance for light personal vehicles, such as most e-scooters, but it expressly excludes pedal-assisted bicycles of up to 250 W and 25 km/h. Royal Decree 52/2026, in force since 30 January 2026, created the DGT register for those vehicles and also leaves EPACs out.",
      "In other words, the insurance and register for e-scooters date from January 2026, not October, and do not affect your electric bike. Even so, voluntary third-party liability insurance can cover damage you cause to other people.",
      { h2: "When an electric bike stops being a bicycle" },
      "If the motor exceeds 250 W, keeps helping above 25 km/h or moves the bike without pedalling, it does not meet the legal definition of an EPAC. Bikes that assist up to 45 km/h (S-pedelecs) are mopeds: they need a number plate, insurance, an AM licence and a type-approved motorcycle helmet. Like any moped, they also require closed shoes on every road and gloves on interurban roads.",
      "All the two-wheeled bikes in this catalogue are advertised with assistance limited to 25 km/h. So is the Fafrees F20 Mate tricycle, and the legal definition refers to cycles, not only two-wheelers; even so, check the rated power in its documents before riding it.",
      { h2: "What else changed for bicycles in October 2026" },
      {
        lista: [
          "In town you should preferably ride in the centre of the lane. Motor vehicles behind you must keep at least 5 metres away.",
          "If there is a bike lane, using it is preferred, and it is compulsory only where the R-407a sign says so.",
          "Riding on the pavement is not allowed. Town councils may allow it for children up to 12 accompanied by an adult on foot.",
          "To carry a child on a single-seat bike you must be an adult. The child can weigh up to 22 kg and must ride in an approved additional seat.",
          "At night or in poor visibility, on interurban roads you need at least one light or reflective item visible from 150 metres.",
        ],
      },
      { h2: "E-scooters: how they differ" },
      "In law, an e-scooter is not a bicycle but a personal mobility vehicle. Since 1 October 2026 you must be 15 to ride one and wear a helmet. It must also have a circulation certificate, be registered with the DGT and carry an ID label. Uncertified ones sold before 22 January 2024 can be used until 22 January 2027, but they must be registered too.",
      "This guide summarises national rules and is not legal advice. Your town council can add rules on parking, pedestrian areas or pavement bike lanes, so check its by-laws.",
    ],
    fuentes: [
      { titulo: "Royal Decree 518/2026: helmets, cycling and e-scooters (BOE, in Spanish)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889" },
      { titulo: "General Traffic Regulations, consolidated text (BOE, in Spanish)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514" },
      { titulo: "General Vehicle Regulations: definitions of EPAC, moped and VMP (BOE, in Spanish)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826" },
      { titulo: "Law 5/2025: compulsory insurance for light personal vehicles (BOE, in Spanish)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-15424" },
      { titulo: "Royal Decree 52/2026: register of light personal vehicles (BOE, in Spanish)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-2140" },
      { titulo: "General Driver Regulations: AM licence (BOE, in Spanish)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481" },
    ],
  },
};

type MejorTexto = Pick<Mejor, "titulo" | "tituloSeo" | "resumen" | "intro" | "criterios" | "faq" | "imagenPlaceholder"> & {
  /** Motivo de cada ganadora, por id de bici. */
  motivos: Record<string, string>;
};

export const MEJORES_EN: Record<string, MejorTexto> = {
  "mejores-ebikes-urbanas-2026": {
    titulo: "The best city e-bikes of 2026",
    tituloSeo: "Best City E-Bikes of 2026",
    resumen: "Three different profiles for getting around town, based on their specs: the longest range, the highest torque and the entry-level pick.",
    intro:
      "There is no single “best” city e-bike: there is a best one for your route and your budget. Here we compare the three city bikes in our catalogue by their published specs instead of forcing a single winner.",
    criterios: [
      { titulo: "Claimed range", descripcion: "Km the manufacturer claims for each model." },
      { titulo: "Torque", descripcion: "The motor's Nm, when the manufacturer publishes it." },
      { titulo: "Weight and brakes", descripcion: "Kilos you have to move by hand and brake type, when confirmed." },
      { titulo: "Price", descripcion: "Entry cost compared with what each model offers." },
    ],
    motivos: {
      b03: "A confirmed 24 kg and the highest torque (65 Nm) of the three city bikes in the catalogue.",
      b02: "A claimed range of up to 120 km, the longest of the city bikes, with confirmed hydraulic brakes.",
      b01: "€600, the cheapest city bike in the catalogue, with a 540 Wh battery and an estimated range of 40-80 km.",
    },
    faq: [
      {
        pregunta: "Do I need a mid-drive motor for city riding?",
        respuesta: "Not necessarily. A hub motor works well in a flat city and on short trips; you notice a mid-drive motor more on hills and when setting off with a load.",
      },
      {
        pregunta: "Is it worth paying more for a removable battery?",
        respuesta: "If you have nowhere to plug in the whole bike (a shared garage with no socket, for example), yes: you can take just the battery indoors to charge.",
      },
      {
        pregunta: "How much range is enough for the city?",
        respuesta: "For city trips of under 15 km a day, 300-400 Wh is usually enough without charging every night.",
      },
    ],
    imagenPlaceholder: "Three different city e-bikes parked side by side on a street",
  },
  "mejores-ebikes-menos-2000-euros": {
    titulo: "The best e-bikes under €2,000 (2026)",
    tituloSeo: "Best E-Bikes Under €2,000 (2026)",
    resumen: "Where corners are cut at this price, and which models in our catalogue cut them best according to their published specs.",
    intro:
      "Under €2,000, every e-bike cuts corners somewhere: brakes, battery, components or equipment. The useful question is not “which one is perfect” but “which one cuts what matters least to you”.",
    criterios: [
      { titulo: "Range for the price", descripcion: "Estimated km of range for every euro spent." },
      { titulo: "Torque", descripcion: "Published Nm, when the manufacturer confirms it." },
      { titulo: "Brakes", descripcion: "Hydraulic disc versus mechanical or unconfirmed in this price range." },
    ],
    motivos: {
      b10: "€699 with 45 Nm of torque, disc brakes and a removable battery: good torque for the price among trekking bikes.",
      b03: "€729 with hydraulic brakes and a confirmed weight (24 kg), which is rare at this price.",
      b12: "€1,049 with a torque sensor, a 624 Wh battery and 20×4.0\" fat tyres: a lot of folding bike for the price.",
    },
    faq: [
      {
        pregunta: "What do cheap e-bikes cut first?",
        respuesta: "Almost always the brakes (mechanical instead of hydraulic disc) and the published information: many entry-level listings leave out the weight, gears or exact motor type.",
      },
      {
        pregunta: "Is it worth waiting and saving for a higher range?",
        respuesta: "It depends on how you use it: for short, flat trips, a well-chosen entry-level bike does the job perfectly and there is no need to overpay.",
      },
    ],
    imagenPlaceholder: "Budget e-bike with a visible price tag in a shop",
  },
  "mejores-ebikes-montana-2026": {
    titulo: "The best mountain e-bikes of 2026",
    tituloSeo: "Best Mountain E-Bikes (2026)",
    resumen: "So far we have analysed only one mountain e-bike: 720 Wh, 80 Nm of torque and hydraulic brakes for €1,299.",
    intro: "For now this selection has a single candidate: the Antgooat Speedy 29\", the only mountain e-bike we have analysed. Here is what the manufacturer publishes about its battery, suspension, brakes and price, and what to look at if you compare it with others.",
    criterios: [
      { titulo: "Battery and suspension", descripcion: "Available Wh and whether the suspension is front-only or full." },
      { titulo: "Brakes and drivetrain", descripcion: "Brake type and number of gears, when confirmed." },
      { titulo: "Price", descripcion: "Researched entry cost compared with what each model offers." },
    ],
    motivos: { b08: "Removable 720 Wh battery, 80 Nm of torque and hydraulic brakes for €1,299." },
    faq: [
      {
        pregunta: "Do I need full suspension to ride an e-bike in the mountains?",
        respuesta: "Only if the terrain is technical or the descents are demanding. For tracks and paths, a hardtail with a good front fork is usually enough.",
      },
      {
        pregunta: "Why do some listings not publish the range?",
        respuesta: "Some manufacturers do not certify an official figure for the European market, or only publish a very general estimate. We prefer to publish no figure rather than invent one.",
      },
    ],
    imagenPlaceholder: "Mountain e-bike leaning at a viewpoint",
  },
  "mejores-ebikes-plegables-maletero-2026": {
    titulo: "The 3 best folding e-bikes for your car boot",
    tituloSeo: "Best Folding E-Bikes for Your Car Boot",
    resumen: "Folding bikes from our catalogue, ordered by what really matters for the car: how much they weigh when you lift them and whether they fold completely.",
    intro:
      "For a car boot, the spec that matters most is not range: it is the weight (what you will lift every time) and whether the bike really folds or is only “semi-folding”. Here are three standout folding bikes from our catalogue with those facts made clear, without assuming boot sizes we could not confirm.",
    criterios: [
      { titulo: "Weight", descripcion: "Kilos to lift in and out of the boot, according to the manufacturer." },
      { titulo: "Real fold", descripcion: "Whether it folds completely or the manufacturer calls it “semi-folding”." },
      { titulo: "Claimed range", descripcion: "Claimed km, so you do not get stranded if you also use it away from the car." },
    ],
    motivos: {
      b05: "19 kg with belt drive, a 50 Nm Bafang motor with torque sensor, NFC and IPX6: the most complete folding bike in the catalogue.",
      b06: "24\" wheels, the largest of the folding bikes: more stability and comfort, fully equipped and made in Spain.",
      b04: "The longest claimed range of the three (70-150 km) from 562 Wh for only €800. It includes a rack and bag, but weighs 29 kg.",
    },
    faq: [
      {
        pregunta: "Do all “folding” e-bikes fold completely?",
        respuesta: "No. Some manufacturers use “folding” for models where only the handlebar or saddle folds (“semi-folding”), not the whole frame. Before buying, check whether the manufacturer says it folds at the middle of the frame.",
      },
      {
        pregunta: "What size of boot do I need?",
        respuesta: "It depends on the model, and not every manufacturer publishes the exact folded size. If space is very tight, check the folded dimensions on the manufacturer's listing before buying instead of assuming them.",
      },
      {
        pregunta: "How much does a typical folding e-bike weigh?",
        respuesta: "The three folding bikes in this selection range from 19 to 29 kg. If you are going to lift it often, check that figure before choosing.",
      },
    ],
    imagenPlaceholder: "Folding e-bike next to the open boot of a car",
  },
  "mejores-ebikes-cargo-ninos-2026": {
    titulo: "The best cargo e-bikes for the school run",
    tituloSeo: "Best Cargo E-Bikes for Carrying Children",
    resumen: "Tricycle or compact cargo bike: two options from our catalogue compared by stability and maximum load, not just price.",
    intro:
      "When you carry children, the question is not just “how much can it carry”: it is whether you need to keep your balance with that weight behind or in front of you. We compare two load-carrying models from our catalogue by maximum load, frame type and what each manufacturer claims.",
    criterios: [
      { titulo: "Stability", descripcion: "Tricycle (no balancing needed) versus a two-wheeled longtail or compact cargo bike." },
      { titulo: "Maximum load", descripcion: "Kg the manufacturer allows between rider, children and cargo." },
      { titulo: "Torque", descripcion: "The motor's Nm: the more weight you carry, the more you notice it when setting off uphill." },
    ],
    motivos: {
      b14: "It is a tricycle: you do not have to keep your balance with a child's weight behind you, which is the real difference from a two-wheeled cargo bike.",
      b13: "A compact two-wheeled cargo bike with 20×3.0\" fat tyres, full suspension, a 200 kg maximum load and 75 Nm of torque for setting off with weight.",
    },
    faq: [
      {
        pregunta: "Tricycle or two-wheeled cargo bike for carrying children?",
        respuesta: "A tricycle does not need balancing, which can feel more reassuring at low speed or when stopping. In exchange, it takes up more space and turns differently from a normal bike, so it is not just a matter of taste.",
      },
      {
        pregunta: "What maximum load do I need for two children?",
        respuesta: "It depends on the children's weight and on whether you also carry school bags or shopping. The models in this selection allow up to 180 or 200 kg between rider, children and cargo; always check the manufacturer's figure for your case.",
      },
      {
        pregunta: "Do I need more torque if I carry children?",
        respuesta: "Yes: setting off uphill with extra weight asks more of the motor. High torque (65-75 Nm on the models in this selection) helps the start feel effortless.",
      },
    ],
    imagenPlaceholder: "Cargo e-bike with a child in the rear seat on a residential street",
  },
  "mejores-ebikes-baratas-frenos-hidraulicos-2026": {
    titulo: "The cheapest e-bikes with confirmed hydraulic brakes",
    tituloSeo: "Cheap E-Bikes with Hydraulic Brakes",
    resumen: "Not every entry-level e-bike has hydraulic brakes, and many listings do not even confirm the type. These three do, ordered from lowest to highest price.",
    intro:
      "On entry-level e-bikes, brakes are one of the first things to be cut: many budget listings do not even say whether they are hydraulic or mechanical. These are three of the most affordable bikes in our catalogue with hydraulic brakes confirmed by the manufacturer, not assumed.",
    criterios: [
      { titulo: "Price", descripcion: "Researched entry cost, from lowest to highest." },
      { titulo: "Brakes", descripcion: "Only models with confirmed hydraulic brakes, not “disc (type not confirmed)”." },
      { titulo: "What else you get", descripcion: "Range, torque or other extras at that same price." },
    ],
    motivos: {
      b03: "€729, the lowest price in the catalogue with confirmed hydraulic brakes, plus the highest torque of the city bikes (65 Nm).",
      b02: "€899 with confirmed hydraulic brakes and the longest claimed range of the city bikes in the catalogue (up to 120 km).",
      b08: "€1,299 with 720 Wh, 80 Nm of torque and hydraulic brakes: the e-MTB with the largest battery in the catalogue.",
    },
    faq: [
      {
        pregunta: "Why do hydraulic brakes matter compared with mechanical ones?",
        respuesta: "Hydraulic brakes usually stop with more power and consistency and need less maintenance (there is no cable to tighten). On an e-bike, which weighs more and accelerates faster than a normal bike, you notice that difference more.",
      },
      {
        pregunta: "Do all cheap e-bikes have hydraulic brakes?",
        respuesta: "No. Several entry-level models in our own catalogue only confirm “disc”, without saying whether they are hydraulic or mechanical. That is why this selection only includes the ones that confirm it explicitly.",
      },
    ],
    imagenPlaceholder: "Close-up of a hydraulic disc brake calliper on an e-bike wheel",
  },
};

export const ACCESORIOS_EN: Record<string, Pick<Accesorio, "nombre" | "categoria" | "nota" | "paraQue" | "imagenPlaceholder">> = {
  "acc-casco-urbano": {
    nombre: "Certified city helmet",
    categoria: "Safety",
    nota: "Since October 2026 it is compulsory on interurban roads, and on every road for under-16s. In town it is not for everyone else, unless you ride for work, but it reduces the risk of injury in a fall.",
    paraQue: "Protection on city trips and daily commutes.",
    imagenPlaceholder: "Matt city bike helmet on a table",
  },
  "acc-candado-u": {
    nombre: "High-security U-lock",
    categoria: "Safety",
    nota: "An e-bike is a more attractive target for thieves than a conventional bike: do not skimp on the lock.",
    paraQue: "Preventing theft when you leave the bike on the street.",
    imagenPlaceholder: "U-lock securing an e-bike to a lamp post",
  },
  "acc-luces": {
    nombre: "Rechargeable front and rear light set",
    categoria: "Visibility",
    nota: "Many mid- to high-end e-bikes already have built-in lights; on basic ones it is worth adding them.",
    paraQue: "Visibility and safety on rides in low light.",
    imagenPlaceholder: "E-bike rear light on in the dark",
  },
  "acc-alforjas": {
    nombre: "Waterproof panniers",
    categoria: "Carrying",
    nota: "Essential on trekking or touring bikes, and also handy for the weekly shop on a city bike.",
    paraQue: "Carrying luggage or shopping without a backpack.",
    imagenPlaceholder: "Waterproof panniers on a rear rack",
  },
  "acc-funda-bateria": {
    nombre: "Protective battery cover",
    categoria: "Maintenance",
    nota: "Protects the battery from knocks, rain and direct sunlight, especially if it is not removable.",
    paraQue: "Extending the battery's life.",
    imagenPlaceholder: "Neoprene cover over a battery built into an e-bike frame",
  },
  "acc-soporte-movil": {
    nombre: "Handlebar phone mount",
    categoria: "Accessories",
    nota: "Useful for GPS navigation on long rides; choose one with a firm grip and vibration protection.",
    paraQue: "Using your phone as a sat nav while you ride.",
    imagenPlaceholder: "Phone mounted on the handlebar of an e-bike",
  },
  "acc-guardabarros": {
    nombre: "Universal mudguards",
    categoria: "Components",
    nota: "On bikes that do not come with them, they stop the spray on rainy days.",
    paraQue: "Getting to work without mud or water on your clothes.",
    imagenPlaceholder: "Rear mudguard fitted over the wheel of a city e-bike",
  },
  "acc-cargador-rapido": {
    nombre: "Extra fast charger",
    categoria: "Battery",
    nota: "Useful if you charge in two places (home and work) and do not want to carry the charger with you.",
    paraQue: "Charging faster or in two different places.",
    imagenPlaceholder: "E-bike charger plugged in next to a removable battery",
  },
};

export const TRUST_ITEMS_EN = [
  "We compare official specifications published by each manufacturer",
  "We update prices and availability frequently",
  "We clearly mark which links are affiliate links",
  "We never change a score because of commercial agreements",
];

export const NAV_EN: Record<string, string> = {
  "/": "Home",
  "/bicicletas-electricas/": "Electric bikes",
  "/comparador/": "Compare",
  "/calculadoras/": "Calculators",
  "/guias/": "Guides",
  "/ofertas/": "Deals",
};

export const MERCHANTS_EN: Record<string, string> = {
  especializada: "Specialist shop",
  fabricante: "Manufacturer",
};
