"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { loadHeroImage } from "@/lib/hero-images";
import { site } from "@/lib/site";
import { chooseTheme, currentTheme, subscribeTheme, type Theme } from "@/lib/theme";

const FLAP = 400; // .theme-flap kenarı, px
const THEME_COLORS = { light: "#ffffff", dark: "#0a1422" };

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

// Sayfayı sağ alt köşesinden çevirir. Yeni tema View Transition ile alta serilir; kıvrımın kenarı (size) elle ilerletilir.
async function openPeel(from: Theme, to: Theme, start: number) {
  const root = document.documentElement;
  const [width, height] = [root.clientWidth, window.innerHeight];
  const gutter = window.innerWidth - width; // Tarayıcının çubuğu yer kaplıyorsa genişliği; açılan alan onu da örter.
  const full = width + height;
  const flap = document.createElement("div");
  flap.className = "theme-flap";
  flap.dataset.theme = from;
  flap.append(document.createElement("i"), document.createElement("b"));

  // Yavaş ağda görsel beklenirken dokunuş karşılıksız kalmaz.
  await Promise.race([loadHeroImage(to), new Promise((done) => window.setTimeout(done, 300))]);
  root.dataset.peel = "";
  const transition = document.startViewTransition(() => {
    flushSync(() => chooseTheme(to));
    document.body.append(flap);
  });
  const close = async () => {
    flap.remove();
    transition.skipTransition();
    await transition.finished.catch(() => {});
    delete root.dataset.peel;
  };
  try {
    await transition.ready;
  } catch {
    // Sekme gizlendiyse ya da başka bir geçiş araya girdiyse tema animasyonsuz değişmiş olur.
    await close();
    return null;
  }

  const corner = (size: number) =>
    `polygon(${width - size}px ${height}px, ${width + gutter}px ${height - size - gutter}px, ${width + gutter}px ${height}px)`;
  const play = (name: string, keyframes: PropertyIndexedKeyframes) => {
    const animation = root.animate(keyframes, { duration: 1000, fill: "both", pseudoElement: `::view-transition-new(${name})` });
    animation.pause();
    return animation;
  };
  const animations = [
    play("root", { clipPath: [corner(0), corner(full)] }),
    play("theme-flap", { scale: ["0", String(full / FLAP)] }),
  ];
  let size = 0;
  const set = (next: number) => {
    size = Math.min(full, Math.max(0, next));
    for (const animation of animations) animation.currentTime = (size / full) * 1000;
  };
  const run = (target: number, duration: number) =>
    new Promise<void>((done) => {
      const [first, began] = [size, performance.now()];
      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - began) / duration));
        set(first + (target - first) * ease(progress));
        if (progress < 1) requestAnimationFrame(step);
        else done();
      };
      requestAnimationFrame(step);
    });
  set(start);
  return {
    set,
    size: () => size,
    async finish(keep: boolean) {
      try {
        await run(keep ? full : start, keep ? 750 : 300);
        if (!keep) flushSync(() => chooseTheme(from));
      } finally {
        await close();
      }
    },
  };
}

export function ThemeCorner() {
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => "light" as const);

  // Sayfa değişince Next.js etiketleri baştan yazar; renk her geçişte yeniden uygulanır.
  useEffect(() => {
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => (meta.content = THEME_COLORS[theme]));
  }, [theme, pathname]);

  useEffect(() => {
    const corner = button.current!;
    let busy = false;
    let press: { x: number; y: number; peel?: ReturnType<typeof openPeel> } | null = null;
    let reach = 0;
    let dragged = false;

    const other = () => (currentTheme() === "light" ? "dark" : "light");
    const still = () => !document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const open = () => {
      busy = true;
      return openPeel(currentTheme(), other(), corner.offsetWidth);
    };

    const onClick = async () => {
      if (busy || dragged) return;
      if (still()) return chooseTheme(other());
      try {
        await (await open())?.finish(true);
      } finally {
        busy = false;
      }
    };
    const onDown = (event: PointerEvent) => {
      // Parmakla sürükleme sayfayı kaydırır; köşe telefonda yalnızca dokununca çevrilir.
      if (busy || event.button || event.pointerType !== "mouse") return;
      press = { x: event.clientX, y: event.clientY };
      dragged = false;
    };
    const onMove = (event: PointerEvent) => {
      if (!press || !event.isPrimary) return;
      reach = (window.innerWidth - event.clientX + window.innerHeight - event.clientY) / 2;
      if (!press.peel) {
        if (still() || Math.hypot(event.clientX - press.x, event.clientY - press.y) < 6) return;
        dragged = true;
        press.peel = open();
      }
      press.peel.then((peel) => busy && peel?.set(reach));
    };
    const onUp = async (event: PointerEvent) => {
      const peeling = press?.peel;
      press = null;
      if (!peeling) return;
      window.setTimeout(() => (dragged = false), 50); // Sürüklemenin ardından gelen tıklama sayılmaz.
      try {
        const peel = await peeling;
        await peel?.finish(event.type === "pointerup" && peel.size() > Math.min(window.innerWidth, window.innerHeight) * 0.3);
      } finally {
        busy = false;
      }
    };

    corner.addEventListener("click", onClick);
    corner.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      corner.removeEventListener("click", onClick);
      corner.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <button ref={button} type="button" aria-label={site.theme.label} aria-pressed={theme === "dark"} title={site.theme.hint} className="theme-corner">
      <Moon className="on-light" />
      <Sun className="on-dark" />
    </button>
  );
}
