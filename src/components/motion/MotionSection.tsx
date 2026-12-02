"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { bindInteractions, bindScroll, buildIntro } from "./effects";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = ComponentPropsWithoutRef<"section"> & {
  /** "load" plays the intro right away (hero); "scroll" waits until the section scrolls into view. */
  play?: "load" | "scroll";
  /** Rendered element. */
  as?: "section" | "footer" | "div";
};

/**
 * A section that animates its [data-anim] / [data-reveal] / [data-scrub] … children with the
 * shared Serazy motion system (see effects.ts). Children can stay Server Components.
 */
export function MotionSection({ play = "scroll", as: Tag = "section", children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.dataset.motion = "static";
        return;
      }

      let ready = false;
      const tl = buildIntro(root, () => {
        ready = true;
      });
      const unbindScroll = bindScroll(root);
      // Start states are now applied inline, so the CSS guard can lift.
      root.dataset.motion = "ready";

      if (play === "load") {
        tl.play();
      } else {
        ScrollTrigger.create({
          trigger: root,
          start: "top 75%",
          once: true,
          onEnter: () => tl.play(),
        });
      }

      const unbindPointer = bindInteractions(root, () => ready);
      return () => {
        unbindPointer();
        unbindScroll();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} data-motion="pending" {...rest}>
      {children}
    </Tag>
  );
}
