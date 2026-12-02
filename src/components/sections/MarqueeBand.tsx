import { MotionSection } from "@/components/motion/MotionSection";
import { skillGroups } from "@/data/profile";

const allSkills = skillGroups.flatMap((g) => g.skills);
const rowA = allSkills.slice(0, Math.ceil(allSkills.length / 2));
const rowB = allSkills.slice(Math.ceil(allSkills.length / 2));

function Star() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6L12 17.2l-6.2 4.6 2.4-7.6L2 9.6h7.6z" fill="currentColor" />
    </svg>
  );
}

function Row({ items, reverse, className }: { items: string[]; reverse?: boolean; className: string }) {
  // Content is rendered twice so the track can loop seamlessly at -50%.
  const doubled = [...items, ...items];
  return (
    <div data-marquee={reverse ? "reverse" : "forward"} className={`overflow-hidden py-5 ${className}`}>
      <div data-marquee-track className="flex w-max items-center gap-8 pr-8">
        {doubled.map((s, i) => (
          <span key={`${s}-${i}`} className="flex items-center gap-8">
            <span className="text-[clamp(32px,4.6vw,64px)] leading-none font-black tracking-[-0.03em] whitespace-nowrap uppercase">
              {s}
            </span>
            <Star />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two counter-scrolling skill marquees; they speed up and flip direction with your scroll. */
export function MarqueeBand() {
  return (
    <MotionSection as="div" aria-hidden="true" className="relative overflow-hidden bg-navy-950 py-16 md:py-24">
      <div className="-rotate-2 scale-[1.04]">
        <Row items={rowA} className="bg-royal-600 text-white" />
      </div>
      <div className="mt-3 rotate-1 scale-[1.04]">
        <Row items={rowB} reverse className="bg-white text-navy-900 [&_svg]:text-royal-600" />
      </div>
    </MotionSection>
  );
}
