type Tone = "light" | "dark";

const labelTone = {
  light: { num: "text-royal-600", line: "bg-mist-400", text: "text-slate-ink" },
  dark: { num: "text-sky-300", line: "bg-white/35", text: "text-ice-200" },
};

/** "03 —— SKILLS" label with a line that draws in. */
export function SectionLabel({ index, label, tone = "light" }: { index: string; label: string; tone?: Tone }) {
  const t = labelTone[tone];
  return (
    <p data-anim="up" data-at="0" className={`m-0 flex items-center gap-3.5 font-mono text-[13px] tracking-[0.16em] uppercase ${t.text}`}>
      <span className={`font-semibold ${t.num}`}>{index}</span>
      <span aria-hidden="true" data-anim="draw" data-at="0.15" className={`block h-px w-12 ${t.line}`} />
      {label}
    </p>
  );
}

/** Big heading whose lines slide up one after another from behind a hidden edge. */
export function LineHeading({
  id,
  lines,
  accentClass,
  className = "",
  at = 0.1,
}: {
  id?: string;
  lines: string[];
  /** Colour class for the last line. */
  accentClass?: string;
  className?: string;
  at?: number;
}) {
  return (
    <h2
      id={id}
      data-anim="lines"
      data-at={at}
      className={`m-0 leading-[0.98] font-extrabold tracking-[-0.035em] ${className}`}
    >
      {lines.map((line, i) => (
        <span key={line} data-line className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
          <span className={`block ${i === lines.length - 1 && accentClass ? accentClass : ""}`}>{line}</span>
        </span>
      ))}
    </h2>
  );
}
