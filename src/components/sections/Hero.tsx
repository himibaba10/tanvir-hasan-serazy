import Image from "next/image";
import { MotionSection } from "@/components/motion/MotionSection";
import { ArrowUpRight, Download } from "@/components/icons";
import { navLinks, profile, selectedWork, socials } from "@/data/profile";

const photoMask = {
  WebkitMaskImage: "linear-gradient(to bottom, #000 68%, transparent 96%)",
  maskImage: "linear-gradient(to bottom, #000 68%, transparent 96%)",
};

export function Hero() {
  return (
    <MotionSection
      play="load"
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[linear-gradient(160deg,#06103f_0%,#0e2a9c_52%,#2f5bf0_100%)] text-white"
    >
      {/* Giant name behind the photo */}
      <div
        aria-hidden="true"
        data-anim="chars"
        data-at="0.35"
        data-parallax="-22"
        className="absolute inset-x-0 top-[22%] -my-[0.08em] overflow-hidden py-[0.08em] text-center whitespace-nowrap text-[clamp(92px,23vw,340px)] leading-[0.78] font-black tracking-[-0.05em] md:top-[19%]"
      >
        {"SERAZY".split("").map((ch, i) => (
          <span key={i} className="inline-block">
            {ch}
          </span>
        ))}
      </div>

      {/* Photo */}
      <div data-parallax="10" className="absolute inset-x-0 top-[13%] mx-auto w-[min(640px,96vw)] md:top-[12%]">
        <Image
          src="/images/profile/serazy-hero.png"
          alt="Tanvir Hasan Serazy"
          width={829}
          height={1166}
          preload
          sizes="(max-width: 700px) 96vw, 640px"
          data-anim="reveal"
          data-at="0"
          className="block h-auto w-full"
          style={photoMask}
        />
      </div>

      {/* Phone-only shade so the intro text stays readable over the photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-navy-950 via-navy-950/75 to-transparent md:hidden"
      />

      {/* Top bar */}
      <header
        data-anim="stagger-down"
        data-at="0.7"
        className="absolute inset-x-6 top-6 flex items-center justify-between md:inset-x-10 md:top-8"
      >
        <a href="#" className="text-2xl font-extrabold tracking-[-0.02em] text-white hover:text-ice-200">
          Serazy<span className="text-sky-300">.</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-mono text-sm tracking-[0.06em] md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="uppercase text-white hover:text-ice-200">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          data-magnetic
          className="flex h-12 items-center gap-3 bg-white px-5 text-base font-semibold text-navy-900 hover:bg-ice-100"
        >
          Contact Me
          <ArrowUpRight />
        </a>
      </header>

      {/* Vertical label */}
      <p className="absolute left-[22px] top-[62%] m-0 hidden origin-top-left -rotate-90 font-mono text-xs tracking-[0.24em] text-ice-200 lg:block">
        <span data-anim="up" data-at="1.3" className="inline-block">
          FRONT-END ENGINEER — DHAKA, BD
        </span>
      </p>

      {/* Socials (desktop) */}
      <ul
        aria-label="Social links"
        data-anim="stagger-x"
        data-at="1.15"
        className="absolute right-10 top-[52%] m-0 hidden list-none flex-col gap-3.5 p-0 text-right text-sm font-semibold lg:flex"
      >
        {socials.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-ice-200">
              {s.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Intro */}
      <div
        data-anim="stagger"
        data-at="0.95"
        className="absolute inset-x-6 bottom-8 md:inset-x-auto md:bottom-11 md:left-10 md:w-[340px]"
      >
        <p className="m-0 font-mono text-[13px] tracking-[0.14em] text-ice-200">HEY, I&apos;M</p>
        <h1 className="mt-2 text-4xl leading-none font-extrabold tracking-[-0.02em] md:text-[40px]">
          {profile.fullName}
        </h1>
        <p className="mt-3.5 text-base leading-relaxed text-ice-100">{profile.tagline}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={profile.resume}
            data-magnetic
            className="inline-flex h-12 items-center gap-2.5 border-[1.5px] border-white/60 px-5 text-[15px] font-semibold text-white hover:border-white"
          >
            Download Resume
            <Download />
          </a>
          <span className="flex gap-4 text-sm font-semibold lg:hidden">
            {socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-white hover:text-ice-200"
              >
                {s.short}
              </a>
            ))}
          </span>
        </div>
      </div>

      {/* Selected work */}
      <div className="absolute right-10 bottom-11 hidden lg:block">
        <p data-anim="up" data-at="1.0" className="mb-2.5 text-right font-mono text-xs tracking-[0.14em] text-ice-100">
          SELECTED WORK
        </p>
        <div data-anim="thumbs" data-at="1.05" className="flex gap-2.5">
          {selectedWork.map((w) => (
            <figure key={w.name} data-tilt className="m-0 w-28">
              <Image
                src={w.image}
                alt={w.alt}
                width={224}
                height={280}
                sizes="112px"
                className="block h-[140px] w-28 object-cover object-left-top"
              />
              <figcaption className="mt-1.5 text-xs font-semibold">
                {w.name} <span className="font-normal text-ice-100">{w.year}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
