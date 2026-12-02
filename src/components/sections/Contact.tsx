import { MotionSection } from "@/components/motion/MotionSection";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/icons";
import { ContactForm } from "@/components/sections/ContactForm";
import { profile, socials } from "@/data/profile";

export function Contact() {
  return (
    <MotionSection
      id="contact"
      aria-labelledby="contact-heading"
      className="overflow-hidden bg-[linear-gradient(160deg,#0e2a9c_0%,#1d3fd6_55%,#2f5bf0_100%)] px-6 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel index="06" label="Contact" tone="dark" />

        <h2 id="contact-heading" className="mt-8 font-black tracking-[-0.045em] uppercase">
          <span data-anim="lines" data-at="0.1" className="block">
            <span data-line className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span className="block text-[clamp(30px,4.4vw,64px)] leading-none font-extrabold tracking-[-0.03em] text-ice-100">
                Let’s build something
              </span>
            </span>
          </span>
          <span
            data-anim="chars"
            data-at="0.35"
            // LEGENDARY is ~5.98em wide: size it to the content width (viewport minus side padding,
            // capped by the 1360px container) ÷ 6.2, and never let the letters wrap.
            className="-my-[0.08em] block overflow-hidden py-[0.08em] text-[min(calc((100vw-48px)/6.2),219px)] leading-[0.8] whitespace-nowrap md:text-[min(calc((100vw-80px)/6.2),219px)]"
          >
            {"LEGENDARY".split("").map((ch, i) => (
              <span key={i} className="inline-block">
                {ch}
              </span>
            ))}
          </span>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <p data-reveal="up" className="m-0 max-w-md text-lg leading-relaxed text-ice-100">
              Ready to bridge the gap between complex engineering and striking user experiences? Reach out for technical
              collaborations, full-stack inquiries, or just to talk high-performance architecture.
            </p>

            <a
              href={`mailto:${profile.email}`}
              data-reveal="up"
              className="group mt-10 inline-flex items-center gap-4 text-[clamp(24px,2.6vw,36px)] font-bold tracking-[-0.02em] text-white hover:text-ice-100"
            >
              <span className="relative">
                {profile.email}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100"
                />
              </span>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
            </a>

            <dl data-reveal="stagger" className="mt-12 grid grid-cols-[110px_1fr] gap-y-4 text-[15px]">
              <dt className="pt-[3px] font-mono text-xs tracking-[0.12em] text-ice-200">ADDRESS</dt>
              <dd className="m-0 font-semibold">{profile.location}</dd>
              <dt className="pt-[3px] font-mono text-xs tracking-[0.12em] text-ice-200">NETWORK</dt>
              <dd className="m-0 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
                {socials.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="text-white underline-offset-4 hover:underline">
                    {s.label}
                  </a>
                ))}
              </dd>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm email={profile.email} />
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
