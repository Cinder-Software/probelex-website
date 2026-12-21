import type { ReactNode } from "react";

const VARIANTS = {
  underline: {
    className: "-left-[2%] -top-[5px] h-[calc(100%+10px)] w-[104%]",
    path: "M2 47C60 41 130 45 197 39C165 42 140 44 118 47",
  },
  // Kapanış başlığında noktaya değmesin diye daha alçak iner.
  closing: {
    className: "-left-2.5 -top-[5px] h-[calc(100%+10px)] w-[calc(100%+20px)]",
    path: "M4 49C60 44 130 47 192 43C150 48 110 50 84 54",
  },
  strike: {
    className: "-left-[4%] top-0 h-full w-[108%]",
    path: "M1 28C60 22 140 29 199 21",
  },
  circle: {
    className: "-left-2.5 -top-[5px] h-[calc(100%+10px)] w-[calc(100%+20px)]",
    path: "M22 9C70 -3 180 -2 197 20S130 52 60 49S-6 30 12 12S60 2 84 3",
  },
};

// Kırmızı kalem izi. Çizim animasyonu yalnızca "pen-draw" ve "corrections" sınıflı kapsayıcıların içinde oynar (app/globals.css).
export function PenMark({ variant, children }: { variant: keyof typeof VARIANTS; children: ReactNode }) {
  const { className, path } = VARIANTS[variant];
  return (
    <span className="relative whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 50"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute overflow-visible fill-none stroke-red-pen stroke-[max(3px,0.08em)] in-[.bg-ink]:stroke-red-pen-on-ink ${className}`}
      >
        <path d={path} pathLength={1} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
