"use client";

import { useLayoutEffect, type ReactNode } from "react";

let opened = false;

// Eski sayfa hemen kalkar, yenisi kısa bir hareketle yerleşir. View Transition kullanılmaz: geçiş boyunca ekranı dondurur
// ve iki sayfayı üst üste gösterir. Siteye ilk girişte oynamaz; orada perde vardır (components/entry-curtain.tsx).
export function PageTransition({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    if (opened && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .getElementById("content")
        ?.animate({ opacity: [0, 1], translate: ["0 12px", "0 0"] }, { duration: 200, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    }
    opened = true;
  }, []);
  return children;
}
