"use client";

import { useEffect, useRef } from "react";

const MIN_THUMB = 40;

// Fareli cihazda tarayıcının çubuğu yerine geçer: sayfanın üstünde durur, yer kaplamaz, zeminde şerit bırakmaz.
// Kaydırırken ya da imleç sağ kenara gelince görünür ve sürüklenir. Betik çalışmazsa tarayıcının çubuğu kalır.
export function AutoHideScrollbar() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const bar = track.current!;
    const thumb = bar.firstElementChild as HTMLElement;
    let timer: number | undefined;
    let drag: { y: number; top: number } | null = null;

    const measure = () => {
      const range = root.scrollHeight - window.innerHeight;
      const height = Math.max(MIN_THUMB, (bar.clientHeight * window.innerHeight) / root.scrollHeight);
      return { range, height, travel: bar.clientHeight - height };
    };
    const place = () => {
      const { range, height, travel } = measure();
      bar.toggleAttribute("data-empty", range <= 1);
      thumb.style.height = `${height}px`;
      thumb.style.translate = `0 ${range > 0 ? (Math.min(window.scrollY, range) / range) * travel : 0}px`;
    };
    const show = () => {
      root.dataset.scrollbar = "active";
      window.clearTimeout(timer);
      if (!drag) timer = window.setTimeout(() => (root.dataset.scrollbar = "idle"), 900);
    };
    const onScroll = () => {
      place();
      show();
    };
    const onMove = (event: PointerEvent) => {
      if (event.clientX > root.clientWidth - 24) show();
    };
    const onDown = (event: PointerEvent) => {
      if (event.button) return;
      event.preventDefault();
      thumb.setPointerCapture(event.pointerId);
      drag = { y: event.clientY, top: window.scrollY };
      show();
    };
    const onDrag = (event: PointerEvent) => {
      if (!drag) return;
      const { range, travel } = measure();
      window.scrollTo({ top: drag.top + ((event.clientY - drag.y) / travel) * range, behavior: "instant" });
    };
    const onUp = () => {
      drag = null;
      show();
    };

    root.dataset.scrollbar = "idle";
    place();
    const resize = new ResizeObserver(place);
    resize.observe(document.body);
    resize.observe(bar);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    thumb.addEventListener("pointerdown", onDown);
    thumb.addEventListener("pointermove", onDrag);
    thumb.addEventListener("pointerup", onUp);
    thumb.addEventListener("pointercancel", onUp);
    return () => {
      window.clearTimeout(timer);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      thumb.removeEventListener("pointerdown", onDown);
      thumb.removeEventListener("pointermove", onDrag);
      thumb.removeEventListener("pointerup", onUp);
      thumb.removeEventListener("pointercancel", onUp);
      delete root.dataset.scrollbar;
    };
  }, []);
  return (
    <div ref={track} aria-hidden="true" className="page-scrollbar">
      <div />
    </div>
  );
}
