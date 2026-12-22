import { House } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/page-transition";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: site.notFound.heading, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <PageTransition>
      <main id="content" className="shell flex flex-1 flex-col items-start justify-center gap-6 py-24">
        <h1 className="font-serif text-h1 font-semibold">{site.notFound.heading}</h1>
        <p className="max-w-2xl">{site.notFound.lead}</p>
        <Link href="/" className="btn">
          <House />
          {site.notFound.action}
        </Link>
      </main>
    </PageTransition>
  );
}
