import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CorrectionSheet } from "@/components/correction-sheet";
import { PageTransition } from "@/components/page-transition";
import { PenMark } from "@/components/pen-mark";
import { Reveal } from "@/components/reveal";
import { company, site } from "@/lib/site";
import calendar from "./docura-calendar.webp";
import stamp from "./stamp.webp";

const { hero, why, how, stampText, docura, closing } = site.home;

function Principle({ heading, body, children }: { heading: string; body: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 border-t border-line py-10 first-of-type:border-t-0 min-[860px]:grid-cols-[5fr_7fr] min-[860px]:gap-16 min-[860px]:py-16">
      <div>
        <h3 className="font-serif text-h2-sm font-semibold">{heading}</h3>
        <p className="mt-3.5 max-w-[27em]">{body}</p>
      </div>
      <div className="grid min-h-72 content-center rounded-brand bg-fog px-5 py-10 font-serif text-lg font-medium sm:px-16 sm:text-[1.375rem] sm:leading-8">
        <Reveal>{children}</Reveal>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <main id="content" className="overflow-x-clip">
        <section className="shell relative z-1 grid gap-14 pt-12 min-[1100px]:grid-cols-[1.12fr_1fr] min-[1100px]:gap-12 min-[1100px]:pt-22">
          <div>
            <h1 className="pen-draw font-serif text-hero-sm font-semibold min-[860px]:text-hero">
              <PenMark variant="underline">{hero.headingMarked}</PenMark> {hero.headingRest} <br />
              {hero.headingSecondLine}
            </h1>
            <p className="mt-9 max-w-[24em] text-xl leading-8">{hero.lead}</p>
          </div>
          {/* Kâğıt, altındaki koyu bölümün üstüne biner. */}
          <CorrectionSheet corrections={hero.corrections} className="-mb-20 min-[1100px]:-mb-28 min-[1100px]:-mt-5" />
        </section>

        <section className="bg-ink pb-18 pt-36 text-white min-[860px]:pb-32 min-[860px]:pt-55">
          <div className="shell grid gap-9 min-[1100px]:grid-cols-[5fr_7fr] min-[1100px]:gap-16">
            <div>
              <h2 className="font-serif text-statement font-semibold text-balance">{why.heading}</h2>
              <p className="mt-6 max-w-[24em] text-ink-muted">{why.lead}</p>
            </div>
            <Reveal>
              <ul className="font-serif text-h3 font-semibold sm:text-statement">
                {why.items.map(({ text, marked }) => (
                  <li key={marked} className="border-t border-line-on-ink py-5.5 first:border-t-0 first:pt-0">
                    {text}{" "}
                    <span className="ml-3">
                      <PenMark variant="circle">{marked}</PenMark>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="shell py-18 min-[860px]:pb-30 min-[860px]:pt-34">
          <h2 className="font-serif text-statement font-semibold">{how.heading}</h2>
          <div className="mt-4 min-[860px]:mt-6">
            <Principle heading={how.decision.heading} body={how.decision.body}>
              <div aria-hidden="true" className="grid justify-items-center gap-5 text-2xl sm:text-3xl">
                <p className="text-lead">{how.decision.draft}</p>
                <p>
                  <PenMark variant="underline">{how.decision.final}</PenMark>
                </p>
              </div>
            </Principle>
            <Principle heading={how.gaps.heading} body={how.gaps.body}>
              <dl aria-hidden="true" className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-4.5 sm:gap-x-10">
                <dt className="text-lead">{how.gaps.dateLabel}</dt>
                <dd>{how.gaps.date}</dd>
                <dt className="text-lead">{how.gaps.ownerLabel}</dt>
                <dd className="pl-2.5">
                  <PenMark variant="circle">{how.gaps.owner}</PenMark>
                </dd>
                <dt className="text-lead">{how.gaps.amountLabel}</dt>
                <dd>
                  <PenMark variant="underline">{how.gaps.amount}</PenMark>
                </dd>
              </dl>
            </Principle>
            <Principle heading={how.data.heading} body={how.data.body}>
              <ul className="grid gap-3.5">
                {how.data.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </Principle>
          </div>
        </section>

        <section className="relative">
          <Image
            src={stamp}
            alt=""
            className="aspect-3/2 w-full object-cover min-[860px]:aspect-[1.9/1]"
          />
          <div className="inset-x-0 bottom-18 min-[860px]:absolute">
            <p className="shell py-10 font-serif text-h2-sm font-semibold min-[860px]:py-0 min-[860px]:text-[2.5rem] min-[860px]:leading-[3.125rem]">
              <span className="block max-w-[8.6em]">{stampText}</span>
            </p>
          </div>
        </section>

        <section id="products" className="bg-fog">
          <div className="shell grid items-center gap-9 pt-16 min-[860px]:grid-cols-[5fr_7fr] min-[860px]:gap-16 min-[860px]:pt-18">
            <div className="min-[860px]:pb-18">
              <h2 className="font-serif text-h2 font-semibold">{docura.heading}</h2>
              <p className="mt-4.5 max-w-[24em]">{docura.lead}</p>
              <p className="mt-4.5">
                <a href={company.docuraUrl} className="text-link press text-red-pen">
                  {docura.action}
                </a>
              </p>
            </div>
            <Image
              src={calendar}
              alt={docura.imageAlt}
              className="h-60 w-full rounded-t-brand object-cover object-top-left min-[860px]:h-95"
            />
          </div>
        </section>

        <section className="bg-ink text-white">
          <div className="shell flex flex-col gap-12 py-16 min-[860px]:flex-row min-[860px]:items-end min-[860px]:justify-between min-[860px]:py-26">
            <h2 className="font-serif text-h1 font-semibold">
              {closing.heading} <PenMark variant="closing">{closing.headingMarked}</PenMark>
            </h2>
            <p className="max-w-[22em] text-ink-muted">
              {closing.lead}{" "}
              <Link href="/contact" className="text-link text-red-pen-on-ink">
                {closing.action}
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
