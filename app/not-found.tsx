import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: site.notFound.heading, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main id="content" className="shell flex flex-1 flex-col items-start justify-center gap-6 py-24">
      <h1 className="font-serif text-h1 font-semibold">{site.notFound.heading}</h1>
      <p className="max-w-2xl">{site.notFound.lead}</p>
      <Link href="/" className="flex min-h-12 items-center rounded-brand bg-ink px-6 font-semibold text-white hover:bg-line-on-ink">
        {site.notFound.action}
      </Link>
    </main>
  );
}
