const STEPS = [
  { n: "1", title: "Cuéntanos qué buscas", subtitle: "Presupuesto, uso y terreno" },
  { n: "2", title: "Filtra por criterios", subtitle: "Autonomía, motor, peso, precio" },
  { n: "3", title: "Compara modelos", subtitle: "Hasta 4 bicis lado a lado" },
  { n: "4", title: "Revisa la puntuación", subtitle: "Metodología abierta y pública" },
  { n: "5", title: "Calcula tu autonomía", subtitle: "Según tu peso y tu ruta" },
  { n: "6", title: "Compra con confianza", subtitle: "Enlaces claros hacia la tienda" },
];

export function Toolbar() {
  return (
    <section aria-label="Cómo funciona" className="mx-auto max-w-[1280px] px-5 sm:px-8 [--rail-w:168px]">
      <div className="rail grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] divide-line sm:divide-x sm:rounded-3xl sm:border sm:border-line">
        {STEPS.map((step) => (
          <div key={step.n} className="max-sm:rounded-2xl max-sm:bg-surf max-sm:p-4 sm:p-6">
            <span className="flex size-7 items-center justify-center rounded-full bg-acc-s text-[13px] sm:size-9 sm:text-sm font-bold text-acc-d">
              {step.n}
            </span>
            <p className="mt-3 text-sm font-semibold text-ink">{step.title}</p>
            <p className="mt-1 text-sm text-mut">{step.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
