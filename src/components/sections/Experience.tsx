import { MotionSection } from "@/components/motion/MotionSection";
import { LineHeading, SectionLabel } from "@/components/ui/SectionHeading";
import { education, experience } from "@/data/profile";

export function Experience() {
  return (
    <MotionSection
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-mist-50 px-6 py-24 text-navy-900 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-x-6">
        {/* Sticky intro column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="04" label="Experience" />
            <LineHeading
              id="experience-heading"
              lines={["Professional", "journey."]}
              accentClass="text-royal-600"
              className="mt-6 text-[clamp(44px,5vw,72px)]"
            />
            <div data-anim="up" data-at="0.55" className="mt-10 border border-mist-200 bg-white p-6">
              <p className="m-0 font-mono text-xs tracking-[0.12em] text-slate-ink">EDUCATION</p>
              <p className="mt-3 text-lg font-bold">{education.degree}</p>
              <p className="mt-1 text-[15px] text-slate-ink">{education.school}</p>
              <p className="mt-2 font-mono text-[13px] text-royal-600">{education.year}</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative lg:col-span-7 lg:col-start-6">
          <div aria-hidden="true" className="absolute top-3 bottom-3 left-[11px] w-px bg-mist-200">
            <div data-scrub="line" className="h-full w-full bg-royal-600" />
          </div>

          <ol className="m-0 list-none p-0">
            {experience.map((job, i) => (
              <li key={job.company} className="relative pb-20 pl-12 last:pb-0 md:pl-16">
                <span
                  aria-hidden="true"
                  data-reveal="pop"
                  className={`absolute top-1 left-0 flex size-6 items-center justify-center rounded-full border-2 border-royal-600 ${
                    i === 0 ? "bg-royal-600" : "bg-mist-50"
                  }`}
                >
                  <span className={`size-2 rounded-full ${i === 0 ? "bg-white" : "bg-royal-600"}`} />
                </span>

                <div data-reveal="stagger">
                  <p className="m-0 font-mono text-[13px] tracking-[0.12em] text-royal-600 uppercase">{job.period}</p>
                  <h3 className="mt-3 text-[clamp(30px,3.4vw,46px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-xl font-semibold text-slate-ink">{job.company}</p>
                </div>

                <ul data-reveal="stagger" className="m-0 mt-7 flex list-none flex-col gap-3.5 p-0">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3.5 text-[17px] leading-relaxed text-slate-ink">
                      <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-royal-600" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <ul data-reveal="stagger-x" aria-label={`${job.company} tech stack`} className="m-0 mt-7 flex list-none flex-wrap gap-2 p-0">
                  {job.stack.map((s) => (
                    <li key={s} className="border border-mist-200 bg-white px-3 py-1.5 font-mono text-[13px]">
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </MotionSection>
  );
}
