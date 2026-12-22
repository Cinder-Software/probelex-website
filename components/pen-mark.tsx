import type { ReactNode } from "react";

const VARIANTS = {
  // Kapanış başlığında noktaya değmesin diye daha alçak iner.
  closing: {
    className: "-left-2.5 -top-[5px] h-[calc(100%+10px)] w-[calc(100%+20px)]",
    path: "M4 49C60 44 130 47 192 43C150 48 110 50 84 54",
  },
  strike: {
    className: "-left-[4%] top-0 h-full w-[108%]",
    path: "M1 28C60 22 140 29 199 21",
  },
};

// Kırmızı kalem izi. Çizim animasyonu yalnızca "corrections" sınıflı kapsayıcının içinde oynar (app/globals.css).
export function PenMark({ variant, children }: { variant: keyof typeof VARIANTS; children: ReactNode }) {
  const { className, path } = VARIANTS[variant];
  return (
    <span className="relative whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 50"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute overflow-visible fill-none stroke-red-pen stroke-[max(3px,0.08em)] ${className}`}
      >
        <path d={path} pathLength={1} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
