import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Lora, Outfit } from "next/font/google";
import { AutoHideScrollbar } from "@/components/auto-hide-scrollbar";
import { EntryCurtain } from "@/components/entry-curtain";
import { HeroImageCache } from "@/components/hero-image-cache";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeCorner } from "@/components/theme-corner";
import { SITE_URL, isPreview, pageMetadata, site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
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
  robots: isPreview ? { index: false, follow: false } : undefined,
};

// Tarayıcı, stil dosyası gelmeden önceki boş ekranı da doğru renkte çizer.
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1422" },
  ],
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
    <html lang="tr" data-scroll-behavior="smooth" suppressHydrationWarning className={`${outfit.variable} ${lora.variable} ${loraItalic.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans text-body">
        <EntryCurtain />
        <SiteHeader />
        {children}
        <SiteFooter />
        <AutoHideScrollbar />
        <ThemeCorner />
        <HeroImageCache />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
