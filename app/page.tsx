import Link from "next/link";
import { PenMark } from "@/components/pen-mark";
import { company, isFilled, site } from "@/lib/site";

const { hero, docura, closing } = site.home;
const { document } = docura;

// Dikey dolgu, satır yüksekliğini bozmadan dokunma alanını 44 px'e çıkarır.
const linkClass = "py-3 underline decoration-1 underline-offset-[5px] hover:decoration-2";

export default function Home() {
  return (
    <main id="content" className="overflow-x-clip">
      <section className="shell pb-16 pt-12 min-[860px]:pb-30 min-[860px]:pt-22">
        <h1 className="pen-draw font-serif text-hero-sm font-semibold min-[860px]:text-hero">
          <PenMark variant="underline">{hero.headingMarked}</PenMark> {hero.headingRest} <br />
          {hero.headingSecondLine}
        </h1>
        <p className="mt-9 max-w-[31em] text-xl leading-8">{hero.lead}</p>
      </section>

      <section id="products" className="bg-fog">
        <div className="shell grid gap-10 min-[860px]:grid-cols-[5fr_7fr] min-[860px]:gap-16">
          <div className="pt-14 min-[860px]:py-26">
            <h2 className="font-serif text-h2 font-semibold">{docura.heading}</h2>
            <p className="mt-4.5 max-w-[27em]">{docura.lead}</p>
            <p className="mt-4.5">
              {isFilled(company.docuraUrl) ? (
                <a href={company.docuraUrl} className={`text-red-pen ${linkClass}`}>
                  {docura.action}
                </a>
              ) : (
                <span className="text-lead">{docura.soon}</span>
              )}
            </p>
          </div>
          {/* Sayfa geniş ekranda pencerenin sağ kenarından taşar, altta koyu bölümün üstüne biner. */}
          <figure className="relative bg-white px-6 pb-10 pt-8 font-serif font-medium leading-8 shadow-sheet min-[860px]:-mb-10 min-[860px]:mr-[min(-6.5rem,33.5rem-50vw)] min-[860px]:mt-16 min-[860px]:pb-16 min-[860px]:pl-22 min-[860px]:pr-20 min-[860px]:pt-16">
            <div className="flex flex-col gap-4 min-[860px]:max-w-[34rem]">
              <p className="mb-2 text-center text-xl font-semibold">{document.title}</p>
              <p>
                <b className="mr-3 font-semibold">{document.defendantLabel}</b>{" "}
                <PenMark variant="circle">{document.defendant}</PenMark>
              </p>
              <p>
                <b className="font-semibold">{document.subjectLabel}</b> {document.subject}
              </p>
              <p>{document.body}</p>
              <p>
                <b className="font-semibold">{document.groundsLabel}</b>{" "}
                <PenMark variant="underline">{document.grounds}</PenMark>
              </p>
            </div>
            <figcaption className="mt-8 font-sans text-small font-normal text-lead">{document.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="shell flex flex-col gap-12 py-16 min-[860px]:flex-row min-[860px]:items-end min-[860px]:justify-between min-[860px]:py-28">
          <h2 className="font-serif text-h1 font-semibold">
            {closing.heading} <PenMark variant="underline">{closing.headingMarked}</PenMark>
          </h2>
          <p className="max-w-[22em] text-ink-muted">
            {closing.lead}{" "}
            <Link href="/contact" className={`text-red-pen-on-ink ${linkClass}`}>
              {closing.action}
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
