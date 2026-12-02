import Image from "next/image";
import { MotionSection } from "@/components/motion/MotionSection";
import { LineHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { projects } from "@/data/profile";

const cardTheme = [
  { card: "bg-white text-navy-900", muted: "text-slate-ink", chip: "border-mist-200", accent: "text-royal-600", frame: "bg-mist-100" },
  { card: "bg-royal-600 text-white", muted: "text-ice-100", chip: "border-white/30", accent: "text-sky-300", frame: "bg-royal-700" },
  { card: "bg-mist-100 text-navy-900", muted: "text-slate-ink", chip: "border-mist-400", accent: "text-royal-600", frame: "bg-white" },
  { card: "bg-royal-700 text-white", muted: "text-ice-100", chip: "border-white/30", accent: "text-sky-300", frame: "bg-navy-900" },
];

export function Work() {
  return (
    <MotionSection
      id="work"
      aria-labelledby="work-heading"
      className="bg-[linear-gradient(180deg,#06103f_0%,#0b1b5c_100%)] px-6 py-24 text-white md:px-10 md:pt-32 md:pb-[14vh]"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="05" label="Selected work" tone="dark" />
            <LineHeading
              id="work-heading"
              lines={["Things I’ve", "built & shipped."]}
              accentClass="text-sky-300"
              className="mt-6 text-[clamp(44px,6vw,92px)]"
            />
          </div>
          <p data-anim="up" data-at="0.5" className="m-0 font-mono text-[13px] tracking-[0.08em] text-ice-200">
            {projects.length} PROJECTS · 2025 — 2026
          </p>
        </div>

        <div data-stack className="mt-16 flex flex-col gap-8 md:mt-20 md:gap-0">
          {projects.map((p, i) => {
            const t = cardTheme[i % cardTheme.length];
            return (
              <article
                key={p.name}
                data-stack-card
                aria-labelledby={`project-${i}`}
                style={{ top: `calc(12vh + ${i * 26}px)` }}
                className={`grid grid-cols-1 gap-8 overflow-hidden p-6 md:sticky md:mb-[10vh] md:min-h-[74vh] md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:p-10 ${t.card}`}
              >
                <div data-reveal="stagger" className="flex flex-col">
                  <div className="flex items-center justify-between font-mono text-[13px] tracking-[0.1em]">
                    <span className={t.accent}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={t.muted}>{p.year}</span>
                  </div>
                  <p className={`mt-8 font-mono text-[13px] tracking-[0.08em] uppercase ${t.muted}`}>{p.kind}</p>
                  <h3 id={`project-${i}`} className="mt-2 text-[clamp(36px,4.2vw,64px)] leading-[0.98] font-extrabold tracking-[-0.03em]">
                    {p.name}
                  </h3>
                  <p className={`mt-5 text-[17px] leading-relaxed ${t.muted}`}>{p.summary}</p>
                  <ul className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden="true" className={`mt-[10px] h-px w-4 shrink-0 bg-current ${t.accent}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <ul aria-label={`${p.name} tech stack`} className="m-0 mt-auto flex list-none flex-wrap gap-2 p-0 pt-8">
                    {p.stack.map((s) => (
                      <li key={s} className={`border px-3 py-1.5 font-mono text-[12px] ${t.chip}`}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div data-reveal="mask" className={`relative min-h-[240px] overflow-hidden md:min-h-0 ${t.frame}`}>
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 58vw"
                    data-scrub="parallax"
                    className="object-cover object-left-top"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
