/** Evita que «e-bike» se parta por el guion al final de una línea en móvil («e-» / «bike»). */
export function SinCortar({ children }: { children: string }) {
  return children.split(/(e-bikes?)/i).map((trozo, i) =>
    i % 2 === 1 ? (
      <span key={i} className="max-sm:whitespace-nowrap">
        {trozo}
      </span>
    ) : (
      trozo
    ),
  );
}
