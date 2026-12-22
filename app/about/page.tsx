import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CorrectionSheet } from "@/components/correction-sheet";
import { PageTransition } from "@/components/page-transition";
import { pageMetadata, site } from "@/lib/site";

const { about } = site;

export const metadata = pageMetadata("/about/", about);

export default function About() {
  return (
    <PageTransition>
      <main id="content" className="shell flex-1 overflow-x-clip pb-20 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
        <div className="grid gap-14 min-[1100px]:grid-cols-[1.12fr_1fr] min-[1100px]:gap-12">
          <h1 className="max-w-[14em] font-serif text-h1 font-semibold">{about.heading}</h1>
          <CorrectionSheet corrections={about.corrections} />
        </div>
        <div className="mt-16 min-[860px]:mt-24">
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
          <Link href="/company-information" className="text-link press text-red-pen">
            {about.companyInformation.action}
            <ArrowRight className="icon-right" />
          </Link>
        </p>
      </main>
    </PageTransition>
  );
}
