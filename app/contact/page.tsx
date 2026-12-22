import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { ContactLink } from "@/components/contact-link";
import { CopyButton } from "@/components/copy-button";
import { PageTransition } from "@/components/page-transition";
import { PenMark } from "@/components/pen-mark";
import { company, isFilled, pageMetadata, site } from "@/lib/site";

const { contact, nav } = site;

export const metadata = pageMetadata("/contact/", contact);

const rows = [
  {
    icon: Mail,
    label: contact.emailLabel,
    value: (
      <span className="flex items-center justify-between gap-3">
        <ContactLink field="email" className="text-link press text-red-pen" />
        {isFilled(company.email) && (
          <CopyButton value={company.email} label={contact.copyEmail} copiedLabel={contact.copied} />
        )}
      </span>
    ),
  },
  { icon: Phone, label: contact.phoneLabel, value: <ContactLink field="phone" className="text-link press text-red-pen" /> },
  { icon: MapPin, label: contact.addressLabel, value: company.address },
];

export default function Contact() {
  return (
    <PageTransition>
      <main id="content" className="shell flex-1 pb-20 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
        <div className="grid gap-14 min-[860px]:grid-cols-[5fr_7fr] min-[860px]:gap-16">
          <div>
            <h1 className="font-serif text-h1 font-semibold">
              {contact.heading} <PenMark variant="closing">{contact.headingMarked}</PenMark>
            </h1>
            <p className="mt-9 max-w-[22em] text-xl leading-8">{contact.lead}</p>
            <p className="mt-6">
              <Link href={nav.companyInformation.href} className="text-link press font-semibold">
                {nav.companyInformation.label}
                <ArrowRight className="icon-right" />
              </Link>
            </p>
          </div>
          <dl className="rounded-brand bg-fog px-7 sm:px-14">
            {rows.map(({ icon: Icon, label, value }) => (
              <div key={label} className="border-t border-line py-9 first:border-t-0">
                <dt className="flex items-center gap-1.5 text-small text-lead">
                  <Icon />
                  {label}
                </dt>
                <dd className="mt-2 max-w-[24em] font-serif text-h3 font-medium wrap-anywhere max-sm:text-xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    </PageTransition>
  );
}
