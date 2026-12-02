import { MotionSection } from "@/components/motion/MotionSection";
import { navLinks, profile, socials } from "@/data/profile";

export function Footer() {
  return (
    <MotionSection as="footer" className="overflow-hidden bg-navy-950 px-6 pt-20 pb-8 text-white md:px-10 md:pt-24">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-6">
          <div data-anim="stagger" data-at="0" className="md:col-span-5">
            <p className="m-0 text-3xl font-extrabold tracking-[-0.02em]">
              Serazy<span className="text-sky-300">.</span>
            </p>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-ice-100">
              {profile.role} based in {profile.location}.
            </p>
            <a href={`mailto:${profile.email}`} className="mt-5 inline-block font-semibold text-white underline-offset-4 hover:underline">
              {profile.email}
            </a>
          </div>

          <nav aria-label="Footer" data-anim="stagger" data-at="0.15" className="md:col-span-3 md:col-start-7">
            <p className="m-0 font-mono text-xs tracking-[0.14em] text-ice-200">SITEMAP</p>
            <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white hover:text-ice-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-anim="stagger" data-at="0.3" className="md:col-span-3">
            <p className="m-0 font-mono text-xs tracking-[0.14em] text-ice-200">ELSEWHERE</p>
            <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-ice-200">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          data-anim="chars"
          data-at="0.2"
          className="-my-[0.08em] mt-16 overflow-hidden py-[0.08em] text-center whitespace-nowrap text-[min(calc((100vw-48px)/4.2),323px)] md:text-[min(calc((100vw-80px)/4.2),323px)] leading-[0.78] font-black tracking-[-0.01em] text-transparent [-webkit-text-stroke:1.5px_rgba(191,208,255,0.55)] md:mt-20"
        >
          {"SERAZY".split("").map((ch, i) => (
            <span key={i} className="inline-block">
              {ch}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 font-mono text-xs tracking-[0.06em] text-ice-200 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© 2026 {profile.fullName}. All rights reserved.</p>
          <a href="#" data-magnetic className="inline-flex h-11 items-center gap-2 self-start text-white hover:text-ice-100 sm:self-auto">
            BACK TO TOP
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M12 20V4M6 10l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </MotionSection>
  );
}
