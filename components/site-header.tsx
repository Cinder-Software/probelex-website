import Link from "next/link";
import { Logo, LogoMark } from "@/components/logo";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-brand focus:bg-ink focus:px-5 focus:py-2 focus:text-white"
      >
        {site.skipLink}
      </a>
      <header className="shell flex items-center justify-between gap-2 py-4 sm:py-5">
        <Link href="/" className="flex min-h-11 min-w-11 items-center">
          <LogoMark label={site.logoLabel} className="h-7 w-auto sm:hidden" />
          <Logo label={site.logoLabel} className="hidden h-7 w-auto sm:block" />
        </Link>
        <nav aria-label={site.nav.mainLabel}>
          <ul className="flex gap-[clamp(0.5rem,3.4vw,1rem)] sm:gap-9">
            {site.nav.pages.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="flex min-h-11 items-center underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
