import { ArrowDown, ArrowRight, CircleAlert, Mail, ShieldCheck, UserCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { HeroImage } from "@/components/hero-image";
import { HeroLight } from "@/components/hero-light";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { heroImages } from "@/lib/hero-images";
import { site } from "@/lib/site";
import calendar from "./docura-calendar.webp";

const { hero, company: about, products, approach, closing } = site.home;
// content/tr/site.json içindeki ilkelerle aynı sırada.
const principleIcons = [UserCheck, CircleAlert, ShieldCheck];

function Row({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return (
    <section id={id} className="shell group -scroll-mt-10">
      <Reveal className="rule relative grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 py-16 group-first-of-type:before:hidden min-[860px]:grid-cols-[3fr_9fr] min-[860px]:py-26">
        <h2 className="settle font-serif text-h2-sm font-semibold">{heading}</h2>
        <div>{children}</div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  for (const { image, media } of heroImages(null)) preload(image.src, { as: "image", media, fetchPriority: "high" });
  return (
    <PageTransition>
      <main id="content" className="overflow-x-clip">
        {/* Giriş, saydam üst menünün altından başlar. */}
        <div className="hero relative -mt-17 overflow-hidden bg-paper min-[860px]:-mt-20">
          <HeroImage className="hero-image h-100 w-full object-cover object-[79%_0] min-[860px]:absolute min-[860px]:inset-0 min-[860px]:h-full min-[860px]:object-right" />
          <HeroLight />
          <div className="shell relative flex flex-col items-start justify-end pb-12 pt-5 min-[860px]:min-h-[min(53.75rem,100svh)] min-[860px]:pb-19 min-[860px]:pt-30">
            <h1 className="max-w-[7.4em] font-serif text-hero font-semibold text-balance">{hero.heading}</h1>
            <p className="mt-5.5 max-w-[24em] text-xl leading-8">{hero.lead}</p>
            <a href="#company" className="btn mt-7.5">
              {hero.action}
              <ArrowDown className="icon-down" />
            </a>
          </div>
        </div>

        <Row id="company" heading={about.heading}>
          <p className="settle max-w-[21em] font-serif text-h2-sm font-medium text-balance min-[860px]:text-h2">
            {about.statement}
          </p>
          <p className="settle mt-6 max-w-[36em] text-lg leading-8 text-lead">{about.lead}</p>
          <p className="settle mt-6">
            <Link href="/about" className="text-link press font-semibold">
              {about.action}
              <ArrowRight className="icon-right" />
            </Link>
          </p>
        </Row>

        <Row id="products" heading={products.heading}>
          <div className="settle product grid overflow-hidden rounded-brand bg-fog min-[860px]:grid-cols-[4fr_7fr]">
            <div className="flex flex-col items-start px-6 py-7 min-[860px]:p-10">
              <h3 className="font-serif text-h2 font-semibold">{products.name}</h3>
              <p className="mb-7 mt-2.5">{products.lead}</p>
              <p className="mt-auto">
                <Link href="/products" className="text-link press font-semibold">
                  {products.action}
                  <ArrowRight className="icon-right" />
                </Link>
              </p>
            </div>
            <Image
              src={calendar}
              alt={products.imageAlt}
              loading="eager"
              fetchPriority="low"
              className="h-60 w-full object-cover object-top-left min-[860px]:mt-10 min-[860px]:h-100 min-[860px]:rounded-tl-brand"
            />
          </div>
        </Row>

        <Row id="approach" heading={approach.heading}>
          <ul className="grid gap-x-10 gap-y-12 min-[860px]:grid-cols-3">
            {approach.principles.map(({ heading, body }, index) => {
              const Icon = principleIcons[index];
              return (
                <li key={heading} className="settle">
                  {/* Kutu, soldaki bölüm başlığının satırı kadar yüksektir. */}
                  <span className="flex h-[1lh] items-center text-h2-sm">
                    <Icon className="-ml-px size-6.5" />
                  </span>
                  <h3 className="mt-3 font-serif text-h3 font-semibold">{heading}</h3>
                  <p className="mt-2 text-lead">{body}</p>
                </li>
              );
            })}
          </ul>
        </Row>

        <div className="bg-band">
          <Reveal className="shell flex flex-wrap items-center justify-between gap-8 py-18">
            <div className="settle">
              <h2 className="font-serif text-statement font-semibold">{closing.heading}</h2>
              <p className="mt-2.5 text-lead">{closing.lead}</p>
            </div>
            <div className="settle">
              <Link href="/contact" className="btn">
                <Mail />
                {closing.action}
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </PageTransition>
  );
}
