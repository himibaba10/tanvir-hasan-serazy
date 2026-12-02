import { MotionSection } from "@/components/motion/MotionSection";
import { LineHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { education, skillGroups } from "@/data/profile";

const panelTheme = [
  { card: "bg-royal-600 text-white", chip: "border-white/35 text-white", muted: "text-ice-100", ghost: "text-white/10" },
  { card: "bg-white text-navy-900", chip: "border-mist-200 text-navy-900", muted: "text-slate-ink", ghost: "text-navy-900/[0.06]" },
  { card: "bg-royal-700 text-white", chip: "border-white/30 text-white", muted: "text-ice-100", ghost: "text-white/10" },
  { card: "bg-mist-100 text-navy-900", chip: "border-mist-400 text-navy-900", muted: "text-slate-ink", ghost: "text-navy-900/[0.07]" },
];

export function Skills() {
  const total = String(skillGroups.length).padStart(2, "0");
  return (
    <MotionSection id="skills" aria-labelledby="skills-heading" className="bg-navy-950 text-white">
      <div data-hscroll className="relative flex flex-col justify-center py-20 md:py-24 lg:h-screen lg:overflow-hidden lg:py-0">
        <div className="flex flex-col gap-6 px-6 md:px-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="03" label="Skills" tone="dark" />
            <LineHeading
              id="skills-heading"
              lines={["Tools of", "the trade."]}
              accentClass="text-sky-300"
              className="mt-6 text-[clamp(44px,6vw,92px)]"
            />
          </div>
          <p data-anim="up" data-at="0.5" className="m-0 max-w-sm font-mono text-[13px] leading-relaxed tracking-[0.06em] text-ice-200">
            {skillGroups.reduce((n, g) => n + g.skills.length, 0)} technologies across {skillGroups.length} areas
            <span className="hidden lg:inline"> — keep scrolling →</span>
          </p>
        </div>

        <div
          data-hscroll-track
          className="mt-12 flex flex-col gap-5 px-6 md:px-10 lg:mt-14 lg:w-max lg:flex-row lg:gap-6 lg:pr-[20vw]"
        >
          {skillGroups.map((group, i) => {
            const t = panelTheme[i % panelTheme.length];
            return (
              <article
                key={group.title}
                data-hpanel
                className={`relative flex min-h-[340px] flex-col justify-between overflow-hidden p-8 lg:h-[54vh] lg:min-h-[420px] lg:w-[520px] ${t.card}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-4 -bottom-10 text-[220px] leading-none font-black tracking-[-0.06em] select-none ${t.ghost}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div data-reveal="up" className="relative">
                  <p className={`m-0 font-mono text-[13px] tracking-[0.12em] ${t.muted}`}>
                    {String(i + 1).padStart(2, "0")} / {total}
                  </p>
                  <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.02em] md:text-5xl">{group.title}</h3>
                  <p className={`mt-3 max-w-xs text-base leading-relaxed ${t.muted}`}>{group.blurb}</p>
                </div>
                <ul data-reveal="stagger" className="relative m-0 mt-8 flex list-none flex-wrap gap-2 p-0">
                  {group.skills.map((s) => (
                    <li key={s} className={`border px-3.5 py-2 font-mono text-[13px] ${t.chip}`}>
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          <article
            data-hpanel
            className="relative flex min-h-[300px] flex-col justify-between border border-white/20 p-8 lg:h-[54vh] lg:min-h-[420px] lg:w-[420px]"
          >
            <p data-reveal="up" className="m-0 font-mono text-[13px] tracking-[0.12em] text-ice-200">
              FOUNDATION
            </p>
            <div data-reveal="stagger">
              <h3 className="m-0 text-3xl font-extrabold tracking-[-0.02em] md:text-4xl">{education.degree}</h3>
              <p className="mt-4 text-base leading-relaxed text-ice-100">{education.school}</p>
              <p className="mt-2 font-mono text-[13px] tracking-[0.08em] text-sky-300">{education.year}</p>
            </div>
          </article>
        </div>

        <div aria-hidden="true" className="absolute inset-x-10 bottom-10 hidden h-px bg-white/15 lg:block">
          <div data-hscroll-progress className="h-full w-full origin-left scale-x-0 bg-sky-300" />
        </div>
      </div>
    </MotionSection>
  );
}
