"use client";

import { useEffect } from "react";

// Kaydırma çubuğu kaydırırken ya da imleç sağ kenara gelince görünür, sonra gizlenir. Betik çalışmazsa hep görünür.
export function AutoHideScrollbar() {
  useEffect(() => {
    const root = document.documentElement;
    let timer: number | undefined;
    const show = () => {
      root.dataset.scrollbar = "active";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (root.dataset.scrollbar = "idle"), 900);
    };
    const showNearEdge = (event: PointerEvent) => {
      if (event.clientX > root.clientWidth - 24) show();
    };
    root.dataset.scrollbar = "idle";
    window.addEventListener("scroll", show, { passive: true });
    window.addEventListener("pointermove", showNearEdge, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", show);
      window.removeEventListener("pointermove", showNearEdge);
      delete root.dataset.scrollbar;
    };
  }, []);
  return null;
}
