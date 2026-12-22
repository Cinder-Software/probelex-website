"use client";

import { Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

const { nav } = site;

// Kırmızı çizgiyi verilen bağlantının altına taşır; bağlantı yoksa ya da görünmüyorsa gizler.
function placeMarker(menu: HTMLElement | null, link = menu?.querySelector<HTMLElement>("[aria-current]")) {
  const marker = menu?.querySelector<HTMLElement>(".menu-marker");
  if (!marker) return;
  if (!link?.offsetWidth) {
    marker.dataset.hidden = "";
    return;
  }
  // Gizliyken eski yerinden kayarak gelmez, doğrudan yeni yerinde belirir.
  marker.toggleAttribute("data-jump", "hidden" in marker.dataset);
  marker.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
  delete marker.dataset.hidden;
}

export function SiteHeader() {
  const pathname = usePathname().replace(/\/$/, "");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLElement>(null);
  const [solid, setSolid] = useState(false);
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);

  // Geniş ekranda aşağı kayınca küçülür, birkaç piksel yukarı kayınca eski boyuna döner. Telefonda boyu sabittir.
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      setSolid(y > 8);
      if (y <= 8) setSmall(false);
      else if (Math.abs(y - last) < 6) return;
      else setSmall(y > last);
      last = y;
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    const rest = () => placeMarker(menu.current);
    rest();
    document.fonts.ready.then(rest);
    window.addEventListener("resize", rest);
    return () => window.removeEventListener("resize", rest);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      header.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-brand focus:bg-content focus:px-5 focus:py-2 focus:text-surface"
      >
        {site.skipLink}
      </a>
      {/* Dış kutunun yüksekliği sabittir; çubuk küçülünce sayfa kaymaz. */}
      <header ref={header} className="pointer-events-none sticky top-0 z-5 h-17 min-[860px]:h-20">
        <div
          data-solid={solid || undefined}
          data-small={small || undefined}
          className="header-bar group pointer-events-auto relative"
        >
          <div className="shell flex min-h-17 items-center gap-9 duration-250 ease-in-out motion-safe:transition-[min-height] min-[860px]:min-h-20 min-[860px]:group-data-small:min-h-15">
            <Link href="/" className="mr-auto flex min-h-11 items-center">
              <Logo
                label={site.logoLabel}
                className="h-6.5 w-auto duration-250 ease-in-out min-[860px]:group-data-small:h-5.5 motion-safe:transition-[height]"
              />
            </Link>
            <nav
              ref={menu}
              id="menu"
              aria-label={nav.mainLabel}
              data-open={open || undefined}
              className="site-menu"
              onClick={() => setOpen(false)}
              onPointerLeave={() => placeMarker(menu.current)}
              onBlur={() => placeMarker(menu.current)}
            >
              <ul className="min-[860px]:flex min-[860px]:gap-8">
                {nav.pages.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={pathname === href ? "page" : undefined}
                      className="flex min-h-11 items-center max-[860px]:px-5 max-[860px]:hover:underline max-[860px]:aria-[current]:font-semibold"
                      onPointerEnter={(event) => placeMarker(menu.current, event.currentTarget)}
                      onFocus={(event) => placeMarker(menu.current, event.currentTarget)}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                <li className="min-[860px]:hidden">
                  <Link href={nav.contact.href} aria-current={pathname === nav.contact.href ? "page" : undefined} className="flex min-h-11 items-center px-5 hover:underline">
                    {nav.contact.action}
                  </Link>
                </li>
              </ul>
              <span aria-hidden="true" data-hidden="" className="menu-marker max-[860px]:hidden" />
            </nav>
            <Link href={nav.contact.href} aria-current={pathname === nav.contact.href ? "page" : undefined} className="btn min-h-11 max-[860px]:hidden">
              <Mail />
              {nav.contact.action}
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              className="-mr-2 min-h-11 cursor-pointer items-center gap-2 px-2 font-semibold max-[860px]:flex min-[860px]:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
              {nav.menuLabel}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
