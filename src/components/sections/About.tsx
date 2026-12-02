import { MotionSection } from "@/components/motion/MotionSection";
import { CodeIcon, GaugeIcon, IdentityIcon, TargetIcon } from "@/components/icons";
import { aboutCards, aboutFacts, profile } from "@/data/profile";

const icons = {
  identity: IdentityIcon,
  code: CodeIcon,
  gauge: GaugeIcon,
  target: TargetIcon,
};

const headingLines = ["Front-end Engineer.", "Problem Solver.", "Experience Builder."];

export function About() {
  return (
    <MotionSection
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden bg-mist-50 px-6 py-20 text-navy-900 md:px-10 md:py-24 lg:min-h-[900px]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-16 lg:gap-24">
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-8">
            <p
              data-anim="up"
              data-at="0"
              className="m-0 flex items-center gap-3.5 font-mono text-[13px] tracking-[0.16em] text-slate-ink"
            >
              <span className="font-semibold text-royal-600">02</span>
              <span aria-hidden="true" data-anim="draw" data-at="0.15" className="block h-px w-12 bg-mist-400" />
              ABOUT ME
            </p>
            <h2
              id="about-heading"
              data-anim="lines"
              data-at="0.1"
              className="mt-6 text-[clamp(44px,5.6vw,78px)] leading-[0.98] font-extrabold tracking-[-0.035em]"
            >
              {headingLines.map((line, i) => (
                <span key={line} data-line className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <span className={`block ${i === headingLines.length - 1 ? "text-royal-600" : ""}`}>{line}</span>
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-[52px]">
            <p data-anim="up" data-at="0.45" className="m-0 text-lg leading-relaxed text-slate-ink md:text-[19px]">
              {profile.bio}
            </p>
            <dl
              data-anim="stagger"
              data-at="0.6"
              className="mt-8 grid grid-cols-[110px_1fr] gap-y-3.5 text-[15px]"
            >
              {aboutFacts.flatMap((f) => [
                <dt key={`${f.label}-t`} className="pt-[3px] font-mono text-xs tracking-[0.1em] text-slate-ink uppercase">
                  {f.label}
                </dt>,
                <dd key={`${f.label}-d`} className="m-0 font-semibold">
                  {f.value}
                </dd>,
              ])}
            </dl>
          </div>
        </div>

        <ul
          aria-label="About me highlights"
          data-anim="cards"
          data-at="0.7"
          className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4"
        >
          {aboutCards.map((card, i) => {
            const Icon = icons[card.icon];
            const featured = i === aboutCards.length - 1;
            return (
              <li
                key={card.title}
                data-tilt
                className={`flex min-h-[260px] flex-col justify-between p-7 lg:h-[290px] ${
                  featured ? "bg-royal-600 text-white" : "border border-mist-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[13px] ${featured ? "text-ice-100" : "text-slate-ink"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    data-anim="pop"
                    data-at={(1.15 + i * 0.12).toFixed(2)}
                    className={`flex size-[52px] items-center justify-center rounded-full ${
                      featured ? "bg-white/15 text-white" : "bg-mist-100 text-royal-600"
                    }`}
                  >
                    <Icon />
                  </span>
                </div>
                <div>
                  <h3 className="m-0 text-[26px] font-bold tracking-[-0.01em]">{card.title}</h3>
                  <p className={`mt-2.5 text-base leading-normal ${featured ? "text-ice-100" : "text-slate-ink"}`}>
                    {card.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </MotionSection>
  );
}
