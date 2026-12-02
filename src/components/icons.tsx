import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 16, strokeWidth = 2.2, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
);

export const Download = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4v12M6 11l6 6 6-6M5 20h14" />
  </Svg>
);

export const IdentityIcon = (p: IconProps) => (
  <Svg size={24} strokeWidth={1.8} {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
  </Svg>
);

export const CodeIcon = (p: IconProps) => (
  <Svg size={24} strokeWidth={1.8} {...p}>
    <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" />
  </Svg>
);

export const GaugeIcon = (p: IconProps) => (
  <Svg size={24} strokeWidth={1.8} {...p}>
    <path d="M3.5 18a8.5 8.5 0 1 1 17 0" />
    <path d="M12 18l4.5-5.5" />
  </Svg>
);

export const TargetIcon = (p: IconProps) => (
  <Svg size={24} strokeWidth={1.8} {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </Svg>
);
