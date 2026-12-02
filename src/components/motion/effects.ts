import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Serazy motion system — one set of GSAP effects shared by every section.
 *
 * Intro (one timeline per section, plays on load or when the section enters):
 *   data-anim="up|down|fade|stagger|stagger-down|stagger-x|chars|lines|draw|reveal|cards|thumbs|pop"
 *   data-at="0.4"            start time (s) inside the section's intro timeline
 *
 * Scroll (each element gets its own trigger — for long sections):
 *   data-reveal="<any effect above>"   plays when the element scrolls into view
 *   data-scrub="line"                  vertical line that draws with scroll
 *   data-scrub="parallax"              image drifts inside its (overflow-hidden) frame
 *   data-hscroll / data-hscroll-track / data-hpanel / data-hscroll-progress
 *                                      pinned horizontal scroll (desktop)
 *   data-stack / data-stack-card       stacking cards that shrink as the next one lands (md+)
 *   data-marquee / data-marquee-track  endless marquee that speeds up and flips with scroll
 *
 * Pointer:
 *   data-parallax="-20"  data-magnetic  data-tilt
 */

export const CLEAR = "transform,opacity,visibility,clipPath,filter";

type Effect = (el: Element) => [Element[], gsap.TweenVars];

const kids = (el: Element) => Array.from(el.children);

export const EFFECTS: Record<string, Effect> = {
  up: (el) => [[el], { y: 48, autoAlpha: 0 }],
  down: (el) => [[el], { y: -36, autoAlpha: 0 }],
  fade: (el) => [[el], { autoAlpha: 0, duration: 1.4, ease: "power2.out" }],
  stagger: (el) => [kids(el), { y: 44, autoAlpha: 0, stagger: 0.08 }],
  "stagger-down": (el) => [kids(el), { y: -32, autoAlpha: 0, stagger: 0.08 }],
  "stagger-x": (el) => [kids(el), { x: 36, autoAlpha: 0, stagger: 0.07 }],
  // Letters rise from behind the container's clipped bottom edge (container needs overflow-hidden).
  // Flat 2D move only — no rotation or perspective, so the letters never change size.
  chars: (el) => [kids(el), { yPercent: 118, duration: 1.3, stagger: 0.07 }],
  lines: (el) => [
    Array.from(el.querySelectorAll("[data-line] > *")),
    { yPercent: 115, rotate: 2.5, duration: 1.25, stagger: 0.12 },
  ],
  draw: (el) => [[el], { scaleX: 0, transformOrigin: "0% 50%", duration: 1.2, ease: "expo.inOut" }],
  cards: (el) => [
    kids(el),
    {
      y: 90,
      rotationX: -28,
      transformPerspective: 1000,
      transformOrigin: "50% 0%",
      autoAlpha: 0,
      duration: 1.3,
      stagger: 0.12,
    },
  ],
  thumbs: (el) => [kids(el), { y: 110, rotate: 8, scale: 0.86, autoAlpha: 0, duration: 1.3, stagger: 0.11 }],
  pop: (el) => [[el], { scale: 0, rotate: -120, autoAlpha: 0, duration: 0.9, ease: "back.out(2.2)" }],
};

/** Effects that need explicit start and end values (clip-path can't tween from "none"). */
const FROM_TO: Record<string, (el: Element) => [Element[], gsap.TweenVars, gsap.TweenVars]> = {
  // Photo: wipes up while un-blurring and settling from a zoom.
  reveal: (el) => [
    [el],
    { clipPath: "inset(100% 0% 0% 0%)", scale: 1.18, y: 60, filter: "blur(14px)" },
    { clipPath: "inset(0% 0% 0% 0%)", scale: 1, y: 0, filter: "blur(0px)", duration: 1.8, ease: "power4.out" },
  ],
  // Block / image wipes up from behind a clip.
  mask: (el) => [
    [el],
    { clipPath: "inset(100% 0% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
  ],
};

const DEFAULTS: gsap.TweenVars = { duration: 1.1, ease: "expo.out", clearProps: CLEAR };

/** Adds one effect to a timeline (intro) or as a standalone scroll-triggered tween (reveal). */
function addEffect(
  type: string,
  el: Element,
  tl: gsap.core.Timeline | null,
  pos: gsap.Position,
  scrollTrigger?: ScrollTrigger.Vars,
) {
  const ft = FROM_TO[type];
  if (ft) {
    const [targets, from, to] = ft(el);
    const vars = { ...DEFAULTS, ...to, ...(scrollTrigger ? { scrollTrigger } : {}) };
    if (tl) tl.fromTo(targets, from, vars, pos);
    else gsap.fromTo(targets, from, vars);
    return;
  }
  const make = EFFECTS[type];
  if (!make) return;
  const [targets, from] = make(el);
  if (!targets.length) return;
  const vars = { ...DEFAULTS, ...from, ...(scrollTrigger ? { scrollTrigger } : {}) };
  if (tl) tl.from(targets, vars, pos);
  else gsap.from(targets, vars);
}

/** Builds the paused intro timeline for one section from its data-anim markers. */
export function buildIntro(root: HTMLElement, onComplete: () => void) {
  const tl = gsap.timeline({ paused: true, onComplete });
  root.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
    const pos = el.dataset.at == null ? "<0.1" : parseFloat(el.dataset.at);
    addEffect(el.dataset.anim!, el, tl, pos);
  });
  return tl;
}

/** Per-element reveals, scrubbed effects, horizontal scroll, stacking cards, marquees. */
export function bindScroll(root: HTMLElement) {
  // data-reveal: same effects as the intro, each on its own trigger
  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    addEffect(el.dataset.reveal!, el, null, 0, { trigger: el, start: "top 85%", once: true });
  });

  // data-scrub="line": a progress line that draws as you scroll past it
  root.querySelectorAll<HTMLElement>('[data-scrub="line"]').forEach((el) => {
    gsap.fromTo(
      el,
      { scaleY: 0, transformOrigin: "50% 0%" },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top 65%", end: "bottom 65%", scrub: 0.6 },
      },
    );
  });

  // data-scrub="parallax": image drifts inside its frame
  root.querySelectorAll<HTMLElement>('[data-scrub="parallax"]').forEach((el) => {
    gsap.fromTo(
      el,
      // 1.16 zoom leaves 8% spare on each edge, so a ±6% drift never shows a gap.
      { yPercent: -6, scale: 1.16 },
      {
        yPercent: 6,
        scale: 1.16,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  // data-marquee: endless loop; scroll speed boosts it, scroll direction flips it
  root.querySelectorAll<HTMLElement>("[data-marquee]").forEach((el) => {
    const track = el.querySelector<HTMLElement>("[data-marquee-track]");
    if (!track) return;
    const reverse = el.dataset.marquee === "reverse";
    // The track holds the content twice, so moving it by half its width loops seamlessly.
    const loop = reverse
      ? gsap.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: 32, ease: "none", repeat: -1 })
      : gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const dir = self.direction;
        const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 350);
        gsap
          .timeline()
          .to(loop, { timeScale: dir * boost, duration: 0.2, ease: "power2.out", overwrite: true })
          .to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" });
      },
    });
  });

  const mm = gsap.matchMedia();

  // Pinned horizontal scroll (desktop only — phones get a vertical stack)
  mm.add("(min-width: 1024px)", () => {
    root.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((pin) => {
      const track = pin.querySelector<HTMLElement>("[data-hscroll-track]");
      if (!track) return;
      const progress = pin.querySelector<HTMLElement>("[data-hscroll-progress]");
      const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);

      const move = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) gsap.set(progress, { scaleX: self.progress });
          },
        },
      });

      track.querySelectorAll<HTMLElement>("[data-hpanel]").forEach((panel) => {
        gsap.from(panel, {
          yPercent: 18,
          rotate: 5,
          scale: 0.9,
          autoAlpha: 0.25,
          ease: "power2.out",
          scrollTrigger: {
            containerAnimation: move,
            trigger: panel,
            start: "left 95%",
            end: "left 55%",
            scrub: true,
          },
        });
      });
    });
  });

  // Stacking cards: each card shrinks and dims as the next ones slide over it
  mm.add("(min-width: 768px)", () => {
    root.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
      const cards = Array.from(stack.querySelectorAll<HTMLElement>("[data-stack-card]"));
      const last = cards[cards.length - 1];
      cards.slice(0, -1).forEach((card, i) => {
        const depth = cards.length - 1 - i;
        // Explicit start values: GSAP can't interpolate a filter from "none".
        gsap.fromTo(card, { scale: 1, filter: "brightness(1)" }, {
          scale: 1 - depth * 0.05,
          filter: `brightness(${1 - depth * 0.14})`,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            endTrigger: last,
            end: "top 15%",
            scrub: true,
          },
        });
      });
    });
  });

  return () => mm.revert();
}

/** Pointer parallax, magnetic buttons and tilt cards. Returns a cleanup. */
export function bindInteractions(root: HTMLElement, isReady: () => boolean) {
  const off: Array<() => void> = [];
  const on = <K extends keyof HTMLElementEventMap>(
    el: HTMLElement,
    type: K,
    fn: (e: HTMLElementEventMap[K]) => void,
  ) => {
    el.addEventListener(type, fn);
    off.push(() => el.removeEventListener(type, fn));
  };

  root.querySelectorAll<HTMLElement>('[data-loop="scroll-line"]').forEach((el) => {
    gsap
      .timeline({ repeat: -1, repeatDelay: 0.3 })
      .fromTo(el, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.9, ease: "power2.inOut" })
      .to(el, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power2.inOut" });
  });

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return () => off.forEach((fn) => fn());

  const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]")).map((el) => ({
    d: parseFloat(el.dataset.parallax ?? "0") || 0,
    x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
  }));
  if (layers.length) {
    on(root, "pointermove", (e) => {
      const r = root.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => {
        l.x(nx * l.d * 2);
        l.y(ny * l.d * 1.2);
      });
    });
    on(root, "pointerleave", () => layers.forEach((l) => (l.x(0), l.y(0))));
  }

  root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    on(el, "pointermove", (e) => {
      if (!isReady()) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.35,
        y: (e.clientY - r.top - r.height / 2) * 0.35,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
    on(el, "pointerleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
    });
  });

  root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    on(el, "pointermove", (e) => {
      if (!isReady()) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        rotationY: px * 12,
        rotationX: -py * 12,
        y: -8,
        transformPerspective: 900,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
    on(el, "pointerleave", () => {
      gsap.to(el, { rotationY: 0, rotationX: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
    });
  });

  return () => off.forEach((fn) => fn());
}
