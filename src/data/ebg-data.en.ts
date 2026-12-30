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
    mejorPara: "A simple city bike with a removable 540 Wh battery and a 40-80 km range.",
    idealPara: "A first city e-bike on a very tight budget.",
    noEsPara: "Anyone who wants complete specs: the manufacturer does not publish the torque, the brake type or the weight without packaging.",
    porQue: "A removable 540 Wh battery, 7 speeds, disc brakes, front suspension and lights.",
    analisis:
      "A simple city bike with a removable 540 Wh battery (36V 15Ah) and an estimated range of 40 to 80 km depending on conditions. It has 26 × 2.125\" wheels, a high-carbon steel frame, 7 speeds, disc brakes and a front suspension fork. Several shops give a weight of 23.8 kg; COLORWAY only publishes the shipping weight, 30.5 kg. Maximum load is 120 kg. A pump, a multifunction LCD display and front and rear lights are included.",
    pros: [
      "Removable battery with a key lock",
      "540 Wh battery with an estimated range of 40-80 km",
      "120 kg maximum load and 26\" wheels for stability",
    ],
    contras: [
      "23.8 kg according to several shops, not confirmed by COLORWAY",
      "Torque not published; disc brakes not specified as hydraulic or mechanical",
    ],
    imagenPlaceholder: "Blue COLORWAY BK15 parked next to a city bike lane",
  },
  b02: {
    motor: "250 W rear hub motor, 42 Nm",
    cambios: "Shimano 7-speed",
    frenos: "Hydraulic",
    suspension: "Front fork, sprung seatpost",
    mejorPara: "The longest claimed range of the city bikes in the catalogue, with hydraulic brakes.",
    idealPara: "Anyone who puts range and hydraulic brakes first in a city bike.",
    noEsPara: "Anyone who wants a mid-drive motor: this one has a rear hub motor.",
    porQue: "42 Nm of torque and hydraulic brakes, with a claimed range of up to 120 km.",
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
    mejorPara: "A mid-drive motor and hydraulic brakes in an entry-level city bike.",
    idealPara: "A very tight budget without giving up hydraulic brakes.",
    noEsPara: "Anyone who wants a battery figure that every source agrees on.",
    porQue: "A 65 Nm mid-drive motor, the highest torque of the three city bikes, and hydraulic brakes.",
    analisis:
      "It has a mid-drive motor with 65 Nm of torque, the highest of the three city bikes. It comes with 7 speeds, 160 mm hydraulic brakes and a front suspension fork. Mudguards, rear rack, lights, pump, horn and tool kit are included. It weighs 24 kg and measures 190 × 67 × 105 cm. Maximum load is 120 kg.",
    pros: [
      "65 Nm mid-drive motor, the highest torque of the city bikes",
      "Hydraulic brakes and 7 speeds",
      "Confirmed weight: 24 kg",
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
    mejorPara: "Anyone who wants a long-range folding bike with practical extras (rack + bag).",
    idealPara: "Daily commutes and long rides where a wide range (70-150 km) makes the difference.",
    noEsPara: "Anyone who puts weight first: 29 kg is a lot to carry upstairs.",
    porQue: "The widest claimed range of the folding bikes in the catalogue (70-150 km), with a 562 Wh battery.",
    analisis:
      "A folding 20\" aluminium frame with a 250 W motor, a removable 562 Wh battery (36 V / 15.6 Ah) and a claimed range of 70-150 km. It has mechanical disc brakes, front suspension, 7 speeds and a 120 kg maximum load. A front rack, rear bag, app control, LCD display and IP54 protection are included. It weighs 29 kg.",
    pros: [
      "Very long claimed range (70-150 km) from 562 Wh",
      "Removable battery",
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
    idealPara: "Anyone who often folds and carries the bike: every kilo counts and the belt needs no oil.",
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
    contras: [
      "Claimed range (100 km) with no details of the test conditions",
      "Folded, it adds up to 200 cm (85 × 48 × 67): over the 180 cm that Renfe accepts as hand luggage",
      "Hub motor, not mid-drive",
    ],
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
    porQue: "A 24\" folding bike with hydraulic brakes, Shimano 7-speed gears, the MAHLE SmartBike system, a 470 Wh battery and IP67 connectors.",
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
    mejorPara: "720 Wh, 80 Nm of torque and hydraulic brakes in an entry-level e-MTB.",
    idealPara: "Riders 170-195 cm tall who want a 29\" e-MTB with a large removable battery.",
    noEsPara: "Anyone who wants full suspension or a mid-drive motor: it has a front fork and a hub motor.",
    porQue: "80 Nm, a removable 720 Wh battery, hydraulic brakes and mudguards included.",
    analisis:
      "A 29\" e-MTB with 80 Nm of torque (rear hub motor) and a removable 720 Wh battery, which gives a claimed range of up to 120 km in a low assistance mode. It weighs 31 kg. Hydraulic disc brakes, 7 speeds, front suspension, mudguards and LED lights are included. It comes in grey and green and suits riders from 170 to 195 cm. The brand is not well known.",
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
    mejorPara: "Anyone who wants a 20\" folding fat bike with a removable battery from a European brand.",
    idealPara: "City trips and unpaved paths, where the 20\" × 4\" fat tyres give extra grip.",
    noEsPara: "Anyone who needs suspension: the frame is rigid.",
    porQue: "20\" × 4\" fat tyres, a removable 468 Wh battery, a folding alloy-steel frame and Shimano 7-speed gears.",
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
    mejorPara: "Entry-level trekking with 45 Nm of torque and disc brakes.",
    idealPara: "A first trekking/city e-bike on a tight budget, with a removable battery.",
    noEsPara: "Anyone who needs full technical data: the manufacturer publishes very little.",
    porQue: "45 Nm of torque, a removable 15.6 Ah battery, disc brakes and a claimed range of 100 km.",
    analisis:
      "A trekking/city bike that arrived on Amazon in July 2026, with a 250 W motor and 45 Nm of torque. It has a removable 15.6 Ah battery (the voltage is not listed, so we cannot confirm the Wh) and a claimed range of 100 km, plus disc brakes and a front suspension fork. The manufacturer's listing is very brief: it does not give the weight, frame material, wheel size, gears or exact motor type. 2026 model (J1/J2 ST) with a step-through frame.",
    pros: [
      "45 Nm of torque and disc brakes",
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
    idealPara: "Anyone who needs an e-bike that folds completely, handlebar included. If you plan to take it on public transport, ask for its folded size first.",
    noEsPara: "Anyone riding long distances: with 360 Wh and 14\" wheels, it is made for short trips.",
    porQue: "A 360 Wh battery, a full fold including the handlebar, a 4.5\" display and only 20.8 kg.",
    analisis:
      "A 14\" mini folding bike with a 250 W rear hub motor. At this size, do not expect a climber: it is made for short, flat trips, not for hills with a load. The 360 Wh battery gives an estimated range of 35-45 km depending on assistance, enough for the last mile. It weighs 20.8 kg, and both the handlebar and the frame fold, which makes it easier to take on the metro or bus. Dual mechanical disc brakes, a front fork with a central shock, built-in lights and a 4.5\" LED display are included. Maximum load is 100 kg according to Bodywel's website; some shops say 120. Recommended rider height: 140-185 cm.",
    pros: [
      "Removable 360 Wh battery",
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
    porQue: "Torque sensor (not speed), 624 Wh battery, 20×4.0\" fat tyres and a folding frame.",
    analisis:
      "The EP-2 BOOST is a 20×4.0\" folding fat bike with a torque sensor, which is unusual for folding bikes. With a 624 Wh battery and 55 Nm of torque, it offers more range and power than most folding bikes in the catalogue, in exchange for more weight (30 kg). It has 180 mm mechanical disc brakes, a 6061 aluminium frame and 7 speeds. There is no throttle, but there is a boost button for occasional extra assistance.",
    pros: [
      "Torque sensor, unusual for folding bikes",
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
    contras: ["30 kg, one of the heaviest in the catalogue"],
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
      "We compare the maximum torque and weight of ten motors from the three brands, using their official specs, and what each one is good for.",
    imagenPlaceholder: "Close-up of three different e-bike motors mounted on frames",
    cuerpo: [
      "Choose by motor model, not by brand: Bosch, Shimano and Yamaha all make gentle motors for the city and others with 85 Nm or more for mountain riding. Bosch has the highest torque, with up to 120 Nm on its Performance Line CX.",
      { h2: "Ten motors compared" },
      {
        tabla: {
          cabecera: ["Motor", "Maximum torque", "Weight"],
          filas: [
            ["Bosch Performance Line CX", "120 Nm", "2.8 kg"],
            ["Bosch Performance Line", "75 Nm", "2.8 kg"],
            ["Bosch Active Line Plus", "60 Nm", "2.7 kg"],
            ["Bosch Performance Line SX", "60 Nm", "2 kg"],
            ["Shimano EP801", "85 Nm", "2.7 kg"],
            ["Shimano EP6 (EP600)", "85 Nm", "3 kg"],
            ["Shimano E6100", "60 Nm", "2.8 kg"],
            ["Shimano E5000", "40 Nm", "2.4 kg"],
            ["Yamaha PW-X3", "85 Nm", "2.75 kg"],
            ["Yamaha PWseries S2", "75 Nm", "2.85 kg"],
          ],
        },
      },
      "All ten are mid-drive motors, and the figures are the ones each brand publishes, rounded. This is not their full range. Check the exact generation: Bosch keeps the name when the motor changes, and the previous Performance Line CX stopped at 85 Nm.",
      { h2: "Which one suits you" },
      {
        lista: [
          "City and flat rides: 40 to 60 Nm is enough. Look at the Bosch Active Line Plus or the Shimano E5000 and E6100.",
          "Daily trips with hills, panniers or longer routes: around 75 Nm, like the Bosch Performance Line or the Yamaha PWseries S2.",
          "Mountain riding: 85 Nm or more. This is where the Shimano EP801, the EP6, the Yamaha PW-X3 and the Bosch Performance Line CX fit.",
          "Light bikes: the Bosch Performance Line SX weighs around 2 kg and is the lightest in the table.",
        ],
      },
      { h2: "More torque is not always better" },
      "Bosch warns that higher performance also means more wear and less range, and that the bike manufacturer can limit the torque. Two bikes with the same motor can respond differently.",
      { h2: "What the specs do not tell you: noise and range" },
      "Bosch and Yamaha describe their motors as quiet, but we have found no noise measurements that let you compare the three brands. Range does not depend only on the motor either: the battery, your weight, the terrain and the assistance level all count. For that, try the bike in a shop and check the battery's Wh.",
      { h2: "What about the bikes in our catalogue?" },
      "None of the 14 lists a motor from these three brands in its specs. Only two have a mid-drive motor: the Fischer Viator 4.2i, with an 80 Nm Bafang, and the ONESPORT OT07, with 65 Nm. If you are deciding between a mid-drive and a hub motor, we explain it in another guide.",
      "We have not tested these motors. Figures checked on 27 December 2026.",
    ],
    fuentes: [
      { titulo: "Bosch: Performance Line CX", url: "https://www.bosch-ebike.com/en/products/performance-line-cx" },
      { titulo: "Bosch: Performance Line", url: "https://www.bosch-ebike.com/en/products/performance-line" },
      { titulo: "Bosch: Active Line Plus", url: "https://www.bosch-ebike.com/en/products/active-line-plus" },
      { titulo: "Bosch: Performance Line SX", url: "https://www.bosch-ebike.com/en/products/performance-line-sx" },
      { titulo: "Shimano: EP801", url: "https://bike.shimano.com/en-NA/products/components/pdp.P-DU-EP801.html" },
      { titulo: "Shimano: EP6", url: "https://bike.shimano.com/en-US/product/component/ep6-ep600/DU-EP600.html" },
      { titulo: "Shimano: E6100", url: "https://bike.shimano.com/en-US/product/component/city---trekking-e-bike-e6100-series/DU-E6100.html" },
      { titulo: "Shimano: E5000", url: "https://bike.shimano.com/en-US/product/component/abs1/DU-E5000.html" },
      { titulo: "Yamaha: PW-X3", url: "https://global.yamaha-motor.com/business/e-bike-systems/products36/pw-x3/spec.html" },
      { titulo: "Yamaha: PWseries S2", url: "https://global.yamaha-motor.com/business/e-bike-systems/products36/pw-s2/spec.html" },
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
      { h2: "Does the 22 January 2027 deadline affect your bike?" },
      "Not if it is an EPAC. That day ends the period for riding e-scooters and other personal mobility vehicles (VMP) without a certificate. Spain's General Vehicle Regulations exclude pedal-assisted cycles from VMPs, so your bike does not need a circulation certificate.",
      "Look at how it works, not at what the shop calls it. If it moves on motor power alone, without pedalling, it is not an EPAC. And if it is not a VMP either, for example because it has a saddle and no self-balancing system, ask the seller for documents proving what vehicle it is before you buy.",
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
  "guia-plegable-tren": {
    categoria: "Buying guide",
    titulo: "Taking a folding e-bike on the train in Spain: Renfe's rules and sizes",
    tituloSeo: "Folding E-Bikes on Spanish Trains: Renfe's Rules",
    resumen:
      "Renfe accepts folding bikes whose measurements add up to 180 cm at most. We check which models in our catalogue fit, and what to do if yours does not.",
    imagenPlaceholder: "Folding electric bike on a platform next to a train",
    cuerpo: [
      "On Renfe, a folding bike travels as hand luggage if it is completely folded and its height, length and width add up to 180 cm at most. Renfe's page says nothing about electric bikes, so check with them before buying one with the train in mind.",
      { h2: "What Renfe asks for on each train" },
      {
        tabla: {
          cabecera: ["", "Folded", "Dismantled", "Whole"],
          filas: [
            ["Maximum size", "180 cm adding height, length and width", "140 × 90 × 40 cm", "200 cm long"],
            ["Cover", "Optional", "Compulsory", "Not required"],
            ["Cercanías and Regional without reservation", "Free", "Free", "Free"],
            ["Regional with reservation and Avant", "Free", "Free", "With a bicycle extra, at no cost"],
            ["AVE, Euromed and Intercity", "Free", "With a bicycle extra, at no cost", "Not allowed"],
            ["Avlo", "With a paid luggage extra", "With a paid luggage extra", "Not allowed"],
          ],
        },
      },
      "On Rodalies de Catalunya, the Catalan government sets the conditions, not Renfe.",
      { h2: "Do the folding bikes in our catalogue fit?" },
      "Only two publish their folded measurements, and neither is under 180 cm:",
      {
        tabla: {
          cabecera: ["Model", "Folded size", "Total", "Within 180 cm?"],
          filas: [
            ["ADO Air20 Pro", "85 × 48 × 67 cm", "200 cm", "No"],
            ["LEGEND EBIKES Siena", "86.5 × 79.8 × 46 cm", "212.3 cm", "No"],
          ],
        },
      },
      "They do not fit in the 140 × 90 × 40 cm cover either, because their narrowest side measures 48 and 46 cm. With those figures, they do not meet the sizes Renfe publishes for AVE, Euromed, Intercity and Avlo.",
      "The HITWAY BK6SL1, Nilox X8 Plus, Bodywel T16PRO and ENGWE EP-2 BOOST do not publish their folded measurements. Ask the seller for them and add up the three sides before buying.",
      { h2: "What options you have left" },
      {
        lista: [
          "Cercanías and Regional without reservation: they take the whole bike, unfolded, if it is no longer than 200 cm. It is free and you do not need to book.",
          "Regional with reservation and Avant: you can take it whole if you add the bicycle extra to your ticket. On Avant it depends on the spaces available.",
          "Tricycles: Renfe does not accept them. That rules out the Fafrees F20 Mate, even though it folds.",
        ],
      },
      "At rush hour there may be no room, and Renfe forbids using the train's sockets to charge electric vehicles.",
      { h2: "Do not confuse it with an e-scooter" },
      "Since 7 September 2026 Renfe has accepted e-scooters and other battery-powered personal mobility vehicles again, with a limit of 120 × 50 × 55 cm and compulsory insurance. A pedal-assisted electric bike is not a personal mobility vehicle, so do not assume those rules cover you.",
      "Metro and bus operators have their own rules in each city, and we have not reviewed them here. Renfe's details are those published on 27 December 2026.",
    ],
    fuentes: [
      { titulo: "Renfe: taking your bicycle or scooter on the train (in Spanish)", url: "https://www.renfe.com/es/es/viajar/informacion-util/equipajes/bicicletas-y-patinetes" },
      { titulo: "Renfe: special luggage (in Spanish)", url: "https://www.renfe.com/es/es/viajar/informacion-util/equipajes/equipajes-especiales" },
    ],
  },
  "guia-motor-central-buje": {
    categoria: "Buying guide",
    titulo: "Mid-drive or hub motor: which one to choose on an e-bike",
    tituloSeo: "Mid-Drive or Hub Motor: Which E-Bike to Choose?",
    resumen:
      "The differences between mid-drive and hub motors, with the motor type and torque of the 14 electric bikes in our catalogue.",
    imagenPlaceholder: "Trekking electric bike with a mid-drive motor on a mountain track",
    cuerpo: [
      "Choose a mid-drive motor if you often climb hills or carry weight, and a hub motor if you ride on flat ground and want a simple bike. But look at the torque and the sensor too: sometimes they tell you more than the motor type.",
      { h2: "How they differ" },
      {
        tabla: {
          cabecera: ["", "Mid-drive motor", "Hub motor"],
          filas: [
            ["Where it sits", "At the pedal axle", "In the centre of a wheel, almost always the rear one"],
            ["How it pushes", "Through the chain and gears", "It turns the wheel directly"],
            ["On hills", "Uses the gears: in a low gear it climbs with less effort", "Does not use the gears"],
            ["Weight", "Central and low", "In the wheel"],
            ["Maintenance", "The chain and sprockets work harder", "Changing the motor wheel takes more work"],
          ],
        },
      },
      { h2: "Torque: why a hub motor can match a mid-drive one" },
      "Torque, in Nm, measures how hard the motor pushes. The highest figure in our catalogue is 80 Nm, and one bike of each type shares it: the Fischer Viator 4.2i, with a mid-drive motor, and the Antgooat Speedy 29\", with a hub motor. They are not equivalent on a long climb, because the mid-drive motor is helped by the gears, but the figure shows that “hub” does not mean “weak”.",
      "Nor is a mid-drive motor always expensive: the ONESPORT OT07 has one and is among the cheapest bikes in the catalogue.",
      { h2: "The sensor: what you feel when you pedal" },
      "A torque sensor measures how hard you push and adjusts the assistance. A speed sensor only detects that you are pedalling, and the assistance comes in more abruptly. Mid-drive motors usually have a torque sensor, but so do several bikes with a hub motor: the ENGWE P275 SE, the ADO Air20 Pro, the ENGWE EP-2 BOOST and the Fafrees FF20 CUV. The LEGEND EBIKES Siena uses a speed sensor.",
      { h2: "Which motor each bike in the catalogue has" },
      {
        tabla: {
          cabecera: ["Model", "Motor", "Torque"],
          filas: [
            ["Fischer Viator 4.2i", "Mid-drive", "80 Nm"],
            ["ONESPORT OT07", "Mid-drive", "65 Nm"],
            ["Antgooat Speedy 29\"", "Hub", "80 Nm"],
            ["Fafrees FF20 CUV", "Hub", "75 Nm"],
            ["Fafrees F20 Mate (tricycle)", "Hub", "65 Nm"],
            ["ENGWE EP-2 BOOST", "Hub", "55 Nm"],
            ["HITWAY BK6SL1", "Hub", "55 Nm"],
            ["ADO Air20 Pro", "Hub", "50 Nm"],
            ["ENGWE P275 SE", "Hub", "42 Nm"],
            ["LEGEND EBIKES Siena", "Hub", "40 Nm"],
            ["Bodywel T16PRO", "Hub", "38 Nm"],
            ["COLORWAY BK15", "Hub", "Not published"],
            ["Touroll J1/J2 ST", "Not published", "45 Nm"],
            ["Nilox X8 Plus", "Not published", "Not published"],
          ],
        },
      },
      { h2: "Which one suits you" },
      {
        lista: [
          "Flat city and short trips: a hub motor of around 40 Nm is enough.",
          "Frequent hills, panniers or long routes: a mid-drive motor, or a high-torque hub motor if your budget does not stretch.",
          "If you want smooth assistance when setting off: look for a torque sensor, whatever the motor.",
        ],
      },
      "The figures are the ones each manufacturer publishes. We have not measured the torque or ridden the bikes.",
    ],
  },
  "guia-ayudas-compra": {
    categoria: "Grants",
    titulo: "Grants for buying an electric bike in Spain in 2027",
    tituloSeo: "Grants for Buying an Electric Bike in Spain (2027)",
    resumen:
      "Madrid gives up to €600 and Barcelona up to €400, or €800 for cargo bikes. Requirements, deadlines and how much you would get, with official sources.",
    imagenPlaceholder: "City electric bike parked next to a bike lane",
    cuerpo: [
      "For 2027 we have confirmed two grants in official sources: the Region of Madrid gives up to €600 for an electric bike, and Barcelona City Council up to €400, or €800 for a cargo bike. As of 28 December 2026 we have found no national scheme open for applications.",
      { h2: "Madrid and Barcelona compared" },
      {
        tabla: {
          cabecera: ["", "Region of Madrid", "City of Barcelona"],
          filas: [
            ["Amount", "Up to 50% of the price before tax, €600 maximum", "Up to 40% of the price before VAT, €400 maximum (€800 for cargo bikes)"],
            ["Who can apply", "Adults registered as residents in the region", "Registered residents and companies based in the city"],
            ["Purchases covered", "From 1 January 2024 to 31 December 2028", "From 1 December 2026"],
            ["When to apply", "Until 31 December 2028 if you buy on or after 27 November 2026", "When the first call opens, expected in early 2027"],
            ["How many", "One per person over the whole programme", "One per person; up to five per company"],
          ],
        },
      },
      "In Madrid, if you bought before 27 November 2026, the deadline is three months from the purchase. Tricycles have their own grant: up to 30% of the price before tax, with a maximum of €1,500.",
      { h2: "How much you would get" },
      "The percentage applies to the price before VAT, so cheap bikes do not reach the maximum. These examples are our own calculation with 21% VAT:",
      {
        tabla: {
          cabecera: ["Price with VAT", "Madrid", "Barcelona (city bike)"],
          filas: [
            ["€700", "Up to €289", "Up to €231"],
            ["€1,000", "Up to €413", "Up to €331"],
            ["€1,500", "€600, the maximum", "€400, the maximum"],
          ],
        },
      },
      { h2: "What the bike must have in Madrid" },
      {
        lista: [
          "A motor of up to 250 W that stops helping before 25 km/h or when you stop pedalling.",
          "A lithium battery of 248 Wh or more.",
          "Front and rear lights. Lights bought after you apply do not count.",
          "A rigid frame, without full suspension.",
          "An invoice under €3,000, including VAT.",
        ],
      },
      "Watch out for full suspension. According to their specs, the Fafrees FF20 CUV, the Fafrees F20 Mate tricycle and the Bodywel T16PRO have a shock absorber as well as a suspension fork, so they would not meet that requirement. If your bike folds, ask first how they interpret “rigid frame”.",
      "The invoice must be in your name and show the brand, model and serial or frame number. If you buy online, check first that the shop will include those details.",
      { h2: "What the bike must have in Barcelona" },
      {
        lista: [
          "Be new, with a bell, lights and reflectors.",
          "A motor of up to 250 W that cuts out at 25 km/h and only works while you pedal.",
          "Be registered in the Biciregistro, according to the rules given initial approval in October 2026.",
        ],
      },
      "Applications are not open yet, and the call may add conditions. Keep the invoice if you buy earlier.",
      { h2: "What about Madrid City Council's grant?" },
      "It is separate from the regional one and is now closed. The 2026 Cambia 360 call gave up to 50% of the price before tax and accessories, €400 maximum, to adults living in the city. Applications ran from 15 April to 15 September. We have not found a 2027 call.",
      "The 2026 grant could be combined with other public aid if the total stayed below 75% of the eligible cost. If a new call opens, check whether it keeps that rule.",
      { h2: "Is there a national grant?" },
      "Royal Decree-law 1/2025 created a grant programme for buying pedal-assisted bikes, but left its conditions to a later regulation that we have not found published. Do not confuse it with the 2026 Auto+ Programme: that is for other electric vehicles and does not include bicycles.",
      { h2: "What about the rest of Spain?" },
      "This list is not complete. Other regions and town councils may have grants; here we include only the ones we have read on their official websites. Ask in yours before buying, because some require you to apply within a short period.",
    ],
    fuentes: [
      { titulo: "Region of Madrid: Plan Mueve Madrid (in Spanish)", url: "https://www.comunidad.madrid/medio-ambiente/plan-mueve-madrid-ayudas-fomento-movilidad-sostenible-accesible-todos-comunidad-madrid" },
      { titulo: "BOCM, 26 November 2026: extension of Plan Mueve Madrid (in Spanish)", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/11/26/BOCM-20261126-11.PDF" },
      { titulo: "BOCM, 19 March 2026: Madrid City Council's Cambia 360 (in Spanish)", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/03/19/BOCM-20260319-52.PDF" },
      { titulo: "Barcelona City Council: electric bike grants, 11 December 2026 (in Spanish)", url: "https://www.barcelona.cat/infobarcelona/es/tema/movilidad-y-transportes/luz-verde-a-las-ayudas-para-la-adquisicion-de-bicicletas-electricas_42223.html" },
      { titulo: "Barcelona City Council: initial approval of the rules (in Catalan)", url: "https://ajuntament.barcelona.cat/premsa/2026/10/24/lajuntament-aprova-inicialment-les-bases-reguladores-dels-ajuts-de-400-euros-per-a-ladquisicio-de-bicicletes-electriques/" },
      { titulo: "Royal Decree-law 1/2025, articles 29 to 33 (BOE, in Spanish)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-1560" },
      { titulo: "Royal Decree 609/2026, Auto+ Programme (BOE, in Spanish)", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-16010" },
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
      { titulo: "Battery", descripcion: "Capacity in Wh and whether it can be removed." },
    ],
    motivos: {
      b03: "A confirmed 24 kg and the highest torque (65 Nm) of the three city bikes in the catalogue.",
      b02: "A claimed range of up to 120 km, the longest of the city bikes, with confirmed hydraulic brakes.",
      b01: "The entry-level one: a removable 540 Wh battery and an estimated range of 40-80 km.",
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
  "mejores-ebikes-menos-1000-euros": {
    titulo: "The best e-bikes under €1,000 (2026)",
    tituloSeo: "Best E-Bikes Under €1,000 (2026)",
    resumen: "Four bikes from our catalogue that stand out for their specs, and where each one cuts corners.",
    intro:
      "For the city, the ONESPORT OT07 offers the most under €1,000 according to its specs: a mid-drive motor and hydraulic brakes. If you need to fold it, look at the HITWAY BK6SL1, and if you want to spend as little as possible, the Bodywel T16PRO. We use indicative 2026 prices, so check the current one at the shop.",
    criterios: [
      { titulo: "Brakes", descripcion: "Only two of the seven confirm hydraulic brakes." },
      { titulo: "Motor", descripcion: "Motor type and torque in Nm, when the manufacturer publishes them." },
      { titulo: "Battery", descripcion: "Capacity in Wh, more reliable than the claimed km." },
      { titulo: "Complete data", descripcion: "We leave out listings with no torque or battery figure." },
    ],
    motivos: {
      b03: "A 65 Nm mid-drive motor and hydraulic brakes, unusual at this price. In exchange, its 374 Wh battery is one of the smallest.",
      b02: "Hydraulic brakes, a torque sensor and a claimed 120 km, the longest range of the city bikes in the catalogue.",
      b04: "The folding bike with the largest battery under €1,000: 562 Wh. It weighs 29 kg and its disc brakes are mechanical.",
      b11: "The entry-level option. A 20.8 kg folding bike for short, flat trips: its range is 35 to 45 km.",
    },
    faq: [
      {
        pregunta: "Which other e-bikes in the catalogue cost less than €1,000?",
        respuesta: "According to our indicative prices, the COLORWAY BK15, the Touroll J1/J2 ST and the Nilox X8 Plus. They are not in the selection because an important figure is missing: the torque on the COLORWAY and the Nilox, and the battery's Wh on the Touroll.",
      },
      {
        pregunta: "Where do e-bikes under €1,000 cut corners?",
        respuesta: "Mainly on brakes and information. Of the seven we have below that price, only the ONESPORT OT07 and the ENGWE P275 SE confirm hydraulic brakes.",
      },
      {
        pregunta: "Are there grants for buying a cheap e-bike in Spain?",
        respuesta: "In the Region of Madrid and in Barcelona, yes, but they are a percentage of the price before VAT. For a €700 bike you would get at most about €289 in Madrid or €231 in Barcelona, if it meets the requirements.",
      },
    ],
    imagenPlaceholder: "Affordable city e-bike parked on the street",
  },
  "mejores-ebikes-mas-de-120-kg": {
    titulo: "E-bikes for riders over 120 kg",
    tituloSeo: "E-Bikes for Riders Over 120 kg",
    resumen: "Only four of the 14 bikes in our catalogue publish a maximum load of 150 kg or more. We compare them and explain how much margin to leave.",
    intro:
      "If you weigh more than 120 kg, look for a published maximum load of 150 kg or more. Four models in our catalogue have it. Of the other ten, seven stop at 120 kg or less and three do not publish the figure.",
    criterios: [
      { titulo: "Maximum load", descripcion: "The one the manufacturer publishes. It also includes clothes, backpack and luggage." },
      { titulo: "Brakes", descripcion: "More weight needs more stopping power: hydraulic is better." },
      { titulo: "Torque", descripcion: "More Nm help you set off and climb with more weight." },
    ],
    motivos: {
      b13: "A 200 kg maximum load, the highest in the catalogue, with 75 Nm and hydraulic brakes. It is a cargo bike: long, and 38 kg.",
      b14: "A 180 kg maximum load. It is a tricycle, so there is no need to balance, but it weighs 40 kg and takes up more space.",
      b15: "A 150 kg maximum load, an 80 Nm mid-drive motor and Shimano hydraulic brakes.",
      b12: "A 150 kg maximum load. It folds and has wide tyres, but its disc brakes are mechanical.",
    },
    faq: [
      {
        pregunta: "How much margin should I leave?",
        respuesta: "Add up your weight, clothes, backpack and whatever you carry on the rack. If you weigh 130 kg, a 150 kg bike leaves you 20 kg for everything else.",
      },
      {
        pregunta: "Does the maximum load include the weight of the bike?",
        respuesta: "It depends on the brand. Some publish the total permitted weight, which includes the bike itself, and that cuts the margin a lot. If it is close, ask the seller before buying.",
      },
      {
        pregunta: "Can I ride a bike with a 120 kg maximum load if I weigh a little more?",
        respuesta: "We do not recommend it: the frame, wheels and brakes would work beyond what the manufacturer has planned for.",
      },
    ],
    imagenPlaceholder: "Cargo electric bike with a reinforced frame",
  },
  "mejores-ebikes-menos-2000-euros": {
    titulo: "The best e-bikes under €2,000 (2026)",
    tituloSeo: "Best E-Bikes Under €2,000 (2026)",
    resumen: "Where corners are cut at this price, and which models in our catalogue cut them best according to their published specs.",
    intro:
      "Under €2,000, every e-bike cuts corners somewhere: brakes, battery, components or equipment. The useful question is not “which one is perfect” but “which one cuts what matters least to you”. We use indicative 2026 prices, so check the current one at the shop.",
    criterios: [
      { titulo: "Battery and range", descripcion: "Battery capacity in Wh and the range the manufacturer claims." },
      { titulo: "Torque", descripcion: "Published Nm, when the manufacturer confirms it." },
      { titulo: "Brakes", descripcion: "Hydraulic disc versus mechanical or unconfirmed in this price range." },
    ],
    motivos: {
      b10: "Entry-level trekking with 45 Nm of torque, disc brakes and a removable battery.",
      b03: "A 65 Nm mid-drive motor, hydraulic brakes and a confirmed weight (24 kg).",
      b12: "A folding bike with a torque sensor, a 624 Wh battery and 20×4.0\" fat tyres.",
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
      b04: "The longest claimed range of the three (70-150 km) from 562 Wh. It includes a rack and bag, but weighs 29 kg.",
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
      "On entry-level e-bikes, brakes are one of the first things to be cut: many budget listings do not even say whether they are hydraulic or mechanical. These are three of the most affordable bikes in our catalogue with hydraulic brakes confirmed by the manufacturer, not assumed. We use indicative 2026 prices, so check the current one at the shop.",
    criterios: [
      { titulo: "Price", descripcion: "Ordered by the indicative prices we gathered in 2026." },
      { titulo: "Brakes", descripcion: "Only models with confirmed hydraulic brakes, not “disc (type not confirmed)”." },
      { titulo: "What else you get", descripcion: "Range, torque or other extras." },
    ],
    motivos: {
      b03: "Confirmed hydraulic brakes and the highest torque of the city bikes (65 Nm).",
      b02: "Confirmed hydraulic brakes and the longest claimed range of the city bikes in the catalogue (up to 120 km).",
      b08: "720 Wh, 80 Nm of torque and hydraulic brakes: the e-MTB with the largest battery in the catalogue.",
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
  "You check the price at the shop, always up to date",
  "We clearly mark which links are affiliate links",
  "We never change a score because of commercial agreements",
];

export const NAV_EN: Record<string, string> = {
  "/": "Home",
  "/bicicletas-electricas/": "Electric bikes",
  "/comparador/": "Compare",
  "/calculadoras/": "Calculators",
  "/guias/": "Guides",
};

export const MERCHANTS_EN: Record<string, string> = {
  especializada: "Specialist shop",
  fabricante: "Manufacturer",
};
