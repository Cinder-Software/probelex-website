import Link from "next/link";
import { ContactLink } from "@/components/contact-link";
import { Logo } from "@/components/logo";
import { company, site } from "@/lib/site";

const { nav, footer, contact } = site;
const groups = [
  { label: footer.companyHeading, links: [nav.home, ...nav.pages, nav.contact] },
  { label: footer.legalHeading, links: nav.legal },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line-on-ink bg-ink text-small text-ink-muted">
      <div className="shell pb-10 pt-14 min-[860px]:pt-18">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 min-[860px]:grid-cols-[4fr_2fr_3fr_3fr] min-[860px]:gap-12">
          <Link href="/" className="col-span-full justify-self-start text-white min-[860px]:col-span-1">
            <Logo label={site.logoLabel} className="h-7.5 w-auto" />
          </Link>
          {groups.map(({ label, links }) => (
            <nav key={label} aria-label={label}>
              <h2 className="mb-2 font-semibold text-white">{label}</h2>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-full min-[860px]:col-span-1">
            <h2 className="mb-2 font-semibold text-white">{footer.contactHeading}</h2>
            <dl className="wrap-anywhere">
              <div className="py-2.5">
                <dt className="inline">{contact.emailLabel}: </dt>
                <dd className="inline">
                  <ContactLink field="email" className="press py-3 underline underline-offset-4 hover:text-white" />
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="inline">{contact.phoneLabel}: </dt>
                <dd className="inline">
                  <ContactLink field="phone" className="press py-3 underline underline-offset-4 hover:text-white" />
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="inline">{contact.addressLabel}: </dt>
                <dd className="inline">{company.address}</dd>
              </div>
            </dl>
            <Link href={nav.companyInformation.href} className="flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">
              {nav.companyInformation.label}
            </Link>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-line-on-ink pt-7 min-[860px]:mt-16">
          <p>
            {footer.copyright} {company.legalName}
          </p>
          <p>{footer.hostNote}</p>
          <p>{footer.cookieNote}</p>
        </div>
      </div>
    </footer>
  );
}
