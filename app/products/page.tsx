import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import calendar from "@/app/docura-calendar.webp";
import { PageTransition } from "@/components/page-transition";
import { company, pageMetadata, site } from "@/lib/site";

const { products } = site;
const { docura } = products;

export const metadata = pageMetadata("/products/", products);

export default function Products() {
  return (
    <PageTransition>
      <main id="content" className="shell flex-1 pb-20 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
        <h1 className="max-w-[14em] font-serif text-h1 font-semibold">{products.heading}</h1>
        <p className="mt-9 max-w-[24em] text-xl leading-8">{products.lead}</p>
        <section className="mt-14 overflow-hidden rounded-brand bg-fog min-[860px]:mt-20">
          <div className="flex flex-col items-start justify-between gap-8 px-6 py-8 min-[860px]:flex-row min-[860px]:items-end min-[860px]:p-14">
            <div>
              <h2 className="font-serif text-statement font-semibold">{docura.name}</h2>
              <p className="mt-3 max-w-[24em] text-lg leading-8 text-lead">{docura.lead}</p>
            </div>
            <a href={company.docuraUrl} className="btn shrink-0">
              {docura.action}
              <ArrowUpRight className="icon-out" />
            </a>
          </div>
          <Image
            src={calendar}
            alt={docura.imageAlt}
            loading="eager"
            className="h-auto w-full min-[860px]:mx-auto min-[860px]:w-[calc(100%-7rem)] min-[860px]:rounded-t-brand"
          />
        </section>
      </main>
    </PageTransition>
  );
}
