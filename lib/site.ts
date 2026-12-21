import site from "@/content/tr/site.json";

// Kalıcı alan adı (probelex.com / probelex.com.tr) kesinleşince env ile verilir; canonical ve sitemap bunu kullanır.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://probelex.com";

export { site };
