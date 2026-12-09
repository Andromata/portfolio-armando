/** Collapsible implementation details: the full contributions, kept but out of the way. */
export default function TechnicalDetails({
  label,
  points,
  tone = "light",
}: {
  label: string;
  points: string[];
  tone?: "light" | "dark";
}) {
  const rule = tone === "dark" ? "border-neutral/20" : "border-secondary/20";
  return (
    <details className={`group border-t ${rule}`}>
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 py-4 font-space text-ed-control focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        {label}
        <span aria-hidden="true" className="text-lg leading-none transition-transform group-open:rotate-45">+</span>
      </summary>
      <ul className={`pb-4 grid gap-x-10 lg:grid-cols-2 border-t ${rule}`}>
        {points.map((point, n) => (
          <li key={n} className={`grid grid-cols-[2.5rem_1fr] gap-2 py-3 border-b ${rule} font-space text-ed-body-sm`}>
            <span aria-hidden="true" className="opacity-60 pt-0.5">{String(n + 1).padStart(2, "0")}</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
