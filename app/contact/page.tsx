import { company, isFilled, pageMetadata, site } from "@/lib/site";

const { contact } = site;

export const metadata = pageMetadata("/contact/", contact);

export default function Contact() {
  return (
    <main id="content" className="shell flex-1 pb-20 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
      <h1 className="font-serif text-h1 font-semibold">{contact.heading}</h1>
      <dl className="mt-14 grid gap-10 min-[860px]:mt-20 min-[860px]:grid-cols-2 min-[860px]:gap-16">
        <div>
          <dt className="text-small text-lead">{contact.emailLabel}</dt>
          <dd className="mt-2 text-xl leading-8 wrap-anywhere">
            {isFilled(company.email) ? (
              <a href={`mailto:${company.email}`} className="text-link text-red-pen">
                {company.email}
              </a>
            ) : (
              company.email
            )}
          </dd>
        </div>
        <div>
          <dt className="text-small text-lead">{contact.addressLabel}</dt>
          <dd className="mt-2 max-w-[24em] text-xl leading-8">{company.address}</dd>
        </div>
      </dl>
    </main>
  );
}
