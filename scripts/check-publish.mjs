// Şirket ya da yasal metinde doldurulmamış ya da boş alan varsa yayını durdurur.
import { readFileSync } from "node:fs";

// docura.com.tr 2026-12-21'de kayıtlı değildi; kaydı başkası alırsa bağlantı ona gider. Alan adı alınınca bu denetimi sil.
const unregistered = "https://docura.com.tr";

// Örnek bilgi yalnızca GitHub adresindeki önizlemede yayınlanır (lib/site.ts, isPreview).
const sample = process.env.NEXT_PUBLIC_SITE_URL?.includes(".github.io") ? /(?!)/ : /örnek|example\.com|000 000/i;

function missing(value, path = []) {
  if (typeof value === "string") return !value.trim() || /\[(DOLDURULACAK|ÖNERİ)/.test(value) || value === unregistered || sample.test(value) ? [path.join(".")] : [];
  return Object.entries(value).flatMap(([key, child]) => missing(child, [...path, key]));
}

const found = ["company.json", "legal.json"].flatMap((file) =>
  missing(JSON.parse(readFileSync(`content/tr/${file}`, "utf8")))
    .map((key) => `content/tr/${file}: ${key}`),
);

if (found.length) {
  console.error(`Yayın durduruldu, doldurulacak alanlar:\n${found.join("\n")}`);
  process.exit(1);
}
