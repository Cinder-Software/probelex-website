import Image from "next/image";
import Link from "next/link";
import { pageMetadata, site } from "@/lib/site";
import stamp from "./stamp.webp";

const { about } = site;

export const metadata = pageMetadata("/about/", about);

export default function About() {
  return (
    <main id="content" className="shell flex-1 pb-20 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
      <h1 className="max-w-[14em] font-serif text-h1 font-semibold">{about.heading}</h1>
      <Image
        src={stamp}
        alt={about.imageAlt}
        loading="eager"
        fetchPriority="high"
        className="mt-14 aspect-3/2 w-full rounded-brand object-cover min-[860px]:mt-20 min-[860px]:aspect-2/1"
      />
      <div className="mt-14 min-[860px]:mt-20">
        {about.sections.map(({ heading, body }) => (
          <section
            key={heading}
            className="grid gap-4 border-t border-line py-10 min-[860px]:grid-cols-[5fr_7fr] min-[860px]:gap-16 min-[860px]:py-14"
          >
            <h2 className="font-serif text-h2 font-semibold">{heading}</h2>
            <p className="max-w-[34em] min-[860px]:pt-2">{body}</p>
          </section>
        ))}
      </div>
      <p className="border-t border-line pt-10">
        {about.companyInformation.lead}{" "}
        <Link href="/company-information" className="text-link text-red-pen">
          {about.companyInformation.action}
        </Link>
      </p>
    </main>
  );
}
