import type { Metadata } from "next";
import companyData from "@/content/tr/company.json";
import site from "@/content/tr/site.json";

// Yayın iş akışı tanımsız değişkeni boş metin olarak verir; bu yüzden ?? değil ||.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://probelex.com";

// GitHub adresi yalnızca önizlemedir; arama motorlarına kapalıdır ve örnek bilgiyle yayınlanabilir.
export const isPreview = SITE_URL.includes(".github.io");

export const company: Record<keyof typeof companyData, string> = companyData;

export { site };

// Bilinmeyen değerler "[DOLDURULACAK]" olarak durur.
export function isFilled(value: string): boolean {
  return value.trim() !== "" && !value.startsWith("[");
}

export function fillCompany(text: string): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!Object.hasOwn(company, key)) throw new Error(`Bilinmeyen şirket alanı: {${key}}`);
    return company[key as keyof typeof company];
  });
}

export function pageMetadata(path: string, { title, description }: { title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: site.title }],
    },
  };
}
