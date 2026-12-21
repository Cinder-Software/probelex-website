import Link from "next/link";
import { Logo } from "@/components/logo";
import { company, isFilled, site } from "@/lib/site";

const groups = [
  { label: site.nav.pagesLabel, links: site.nav.pages },
  { label: site.nav.legalLabel, links: site.nav.legal },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line text-small">
      <div className="shell flex flex-col gap-10 py-14">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <Logo label={site.logoLabel} className="h-6 w-auto self-start" />
          <div className="flex gap-10 sm:gap-20">
            {groups.map(({ label, links }) => (
              <nav key={label} aria-label={label}>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="flex min-h-11 items-center underline-offset-4 hover:underline">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="text-lead">{isFilled(company.legalName) ? company.legalName : site.name}</p>
      </div>
    </footer>
  );
}
