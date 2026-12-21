import type { Metadata } from "next";
import { JetBrains_Mono, Lora, Outfit } from "next/font/google";
import { AutoHideScrollbar } from "@/components/auto-hide-scrollbar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_URL, pageMetadata, site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin", "latin-ext"], weight: ["400", "600"] });
const lora = Lora({ variable: "--font-lora", subsets: ["latin", "latin-ext"], weight: ["500", "600"] });
const loraItalic = Lora({ variable: "--font-lora-italic", subsets: ["latin", "latin-ext"], weight: ["500"], style: "italic", preload: false });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin", "latin-ext"], weight: ["500"], preload: false });

export const metadata: Metadata = {
  ...pageMetadata("/", site),
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: `%s | ${site.name}` },
  twitter: { card: "summary_large_image" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/probelex-icon.png`,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${outfit.variable} ${lora.variable} ${loraItalic.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans text-body">
        <SiteHeader />
        {children}
        <SiteFooter />
        <AutoHideScrollbar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
