"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { recomendarBikes, type QuizAnswers, type QuizKmDiarios, type QuizNecesidad, type QuizPrioridad, type QuizTerreno, type QuizUso } from "@/domain/quiz";
import { BikeDealCard } from "./BikeDealCard";
import { useI18n } from "@/lib/use-i18n";

type StepId = "uso" | "terreno" | "kmDiarios" | "presupuestoMax" | "pesoImportante" | "prioridad" | "necesidad";

type Step<T> = {
  id: StepId;
  pregunta: string;
  en: string;
  opciones: Array<{ value: T; label: string; en: string; emoji: string; sublabel?: string }>;
};

const STEPS: [
  Step<QuizUso>,
  Step<QuizTerreno>,
  Step<QuizKmDiarios>,
  Step<number>,
  Step<boolean>,
  Step<QuizPrioridad>,
  Step<QuizNecesidad>,
] = [
  {
    id: "uso",
    pregunta: "¿Para qué la vas a usar sobre todo?", en: "What will you mainly use it for?",
    opciones: [
      { value: "ciudad", label: "Ciudad y trayectos cortos", en: "City and short trips", emoji: "🏙️" },
      { value: "trekking", label: "Rutas largas y cicloturismo", en: "Long rides and touring", emoji: "🚵" },
      { value: "montana", label: "Montaña / offroad", en: "Mountain / off-road", emoji: "⛰️" },
      { value: "cargo", label: "Llevar carga o niños", en: "Carrying cargo or kids", emoji: "👨‍👩‍👧" },
      { value: "multimodal", label: "Combinar con tren o metro", en: "Combining with train or metro", emoji: "🚆" },
    ],
  },
  {
    id: "terreno",
    pregunta: "¿Cómo es el terreno donde más vas a rodar?", en: "What is the terrain like where you will ride most?",
    opciones: [
      { value: "llano", label: "Llano", en: "Flat", emoji: "🛣️" },
      { value: "mixto", label: "Mixto", en: "Mixed", emoji: "🔀" },
      { value: "montanoso", label: "Con cuestas o montaña", en: "Hilly or mountainous", emoji: "⛰️" },
    ],
  },
  {
    id: "kmDiarios",
    pregunta: "¿Cuántos km sueles hacer por salida?", en: "How many km do you usually ride at a time?",
    opciones: [
      { value: "corto", label: "Menos de 10 km", en: "Under 10 km", emoji: "📍" },
      { value: "medio", label: "Entre 10 y 30 km", en: "Between 10 and 30 km", emoji: "🛣️" },
      { value: "largo", label: "Más de 30 km", en: "Over 30 km", emoji: "🗺️" },
    ],
  },
  {
    id: "presupuestoMax",
    pregunta: "¿Cuál es tu presupuesto máximo?", en: "What is your maximum budget?",
    opciones: [
      { value: 1000, label: "Hasta 1.000 €", en: "Up to €1,000", emoji: "💶" },
      { value: 1500, label: "Hasta 1.500 €", en: "Up to €1,500", emoji: "💶" },
      { value: 2500, label: "Hasta 2.500 €", en: "Up to €2,500", emoji: "💰" },
      { value: 4000, label: "Hasta 4.000 €", en: "Up to €4,000", emoji: "💰" },
      { value: 10000, label: "Sin límite estricto", en: "No strict limit", emoji: "🤑" },
    ],
  },
  {
    id: "pesoImportante",
    pregunta: "¿Necesitas subirla a un piso, portal o tren a menudo?", en: "Will you often carry it upstairs or onto a train?",
    opciones: [
      { value: true, label: "Sí, el peso me importa mucho", en: "Yes, weight matters a lot to me", emoji: "🏋️" },
      { value: false, label: "No, se queda aparcada", en: "No, it stays parked", emoji: "🅿️" },
    ],
  },
  {
    id: "prioridad",
    pregunta: "Si tuvieras que priorizar una cosa, ¿cuál sería?", en: "If you had to choose one priority, what would it be?",
    opciones: [
      { value: "autonomia", label: "Autonomía", en: "Range", emoji: "🔋" },
      { value: "precio", label: "Precio", en: "Price", emoji: "💰" },
      { value: "potencia", label: "Potencia del motor", en: "Motor power", emoji: "⚡" },
    ],
  },
  {
    id: "necesidad",
    pregunta: "¿Necesitas que sea plegable o de carga?", en: "Do you need a folding or cargo bike?",
    opciones: [
      { value: "ninguna", label: "No, una bici normal", en: "No, a normal bike", emoji: "🚲" },
      { value: "plegable", label: "Sí, plegable", en: "Yes, folding", emoji: "🧳" },
      { value: "cargo", label: "Sí, de carga", en: "Yes, cargo", emoji: "👨‍👩‍👧" },
    ],
  },
];

type PartialAnswers = Partial<QuizAnswers>;

const SELECCION_FEEDBACK_MS = 220;

export function EncontrarBicicletaQuiz() {
  const { data, t } = useI18n();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<PartialAnswers>({});
  const [selectedValue, setSelectedValue] = useState<unknown>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // En móvil, cada pregunta empieza arriba aunque se hubiera bajado para contestar la anterior.
  const inicioRef = useRef<HTMLDivElement>(null);
  const primeraVez = useRef(true);
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    if (window.matchMedia("(max-width: 639.98px)").matches) {
      inicioRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [stepIndex]);

  const isComplete = stepIndex >= STEPS.length;

  const recomendaciones = useMemo(() => {
    if (!isComplete) return [];
    return recomendarBikes(data.bikes, answers as QuizAnswers, 3);
  }, [isComplete, answers, data]);

  function selectOption(stepId: StepId, value: unknown) {
    if (selectedValue !== null) return;
    setSelectedValue(value);
    timeoutRef.current = setTimeout(() => {
      setAnswers((prev) => ({ ...prev, [stepId]: value }));
      setStepIndex((i) => i + 1);
      setSelectedValue(null);
    }, SELECCION_FEEDBACK_MS);
  }

  function volverAtras() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSelectedValue(null);
    setStepIndex((i) => i - 1);
  }

  function reiniciar() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSelectedValue(null);
    setAnswers({});
    setStepIndex(0);
  }

  if (isComplete) {
    return (
      <div ref={inicioRef} className="scroll-mt-20">
        <h2 className="text-2xl font-extrabold text-ink sm:text-xl sm:font-bold">{t("Tus recomendaciones", "Your recommendations")}</h2>
        <p className="mt-2 text-sm text-mut">
          {t(
            `Según tus respuestas, estas son las ${recomendaciones.length} bicis de nuestro catálogo que mejor encajan. El presupuesto lo aplicamos con precios orientativos: confirma el actual en la tienda.`,
            `Based on your answers, these are the ${recomendaciones.length} bikes in our catalogue that suit you best. We apply your budget using indicative prices, so check the current one at the shop.`,
          )}
        </p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {recomendaciones.map((bike) => (
            <BikeDealCard key={bike.id} bike={bike} showBuyCta />
          ))}
        </div>
        <button
          type="button"
          onClick={reiniciar}
          className="mt-6 rounded-full border border-line px-6 py-3.5 text-sm max-sm:w-full sm:mt-8 sm:py-3 font-semibold text-ink hover:border-ink"
        >
          {t("Volver a empezar", "Start again")}
        </button>
      </div>
    );
  }

  const step = STEPS[stepIndex];

  return (
    <div ref={inicioRef} className="max-w-xl scroll-mt-20">
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <span
            key={s.id}
            className={`h-1.5 flex-1 rounded-full ${i <= stepIndex ? "bg-acc" : "bg-line"}`}
          />
        ))}
      </div>
      <p className="mt-3 text-xs font-medium text-mut">
        {t("Pregunta", "Question")} {stepIndex + 1} {t("de", "of")} {STEPS.length}
      </p>

      <h2 className="mt-2 text-2xl font-bold text-ink max-sm:leading-snug sm:mt-3">{t(step.pregunta, step.en)}</h2>

      <div key={step.id} className="mt-4 flex animate-ebg-in flex-col gap-2.5 sm:mt-6 sm:animate-none sm:gap-3">
        {step.opciones.map((opcion) => {
          const selected = selectedValue === opcion.value;
          return (
            <button
              key={String(opcion.value)}
              type="button"
              disabled={selectedValue !== null}
              onClick={() => selectOption(step.id, opcion.value)}
              className={`flex items-center gap-3 rounded-2xl border px-5 py-4 text-left font-medium transition-colors ${
                selected
                  ? "border-acc bg-acc text-dark"
                  : "border-line text-ink hover:border-acc hover:bg-acc-s disabled:cursor-default disabled:hover:border-line disabled:hover:bg-transparent"
              }`}
            >
              <span aria-hidden="true" className="text-xl">
                {opcion.emoji}
              </span>
              {t(opcion.label, opcion.en)}
            </button>
          );
        })}
      </div>

      {stepIndex > 0 && (
        <button type="button" onClick={volverAtras} className="mt-4 text-sm font-medium max-sm:min-h-11 sm:mt-6 text-mut hover:text-ink">
          {t("← Pregunta anterior", "← Previous question")}
        </button>
      )}
    </div>
  );
}
