// Şirket ya da yasal metinde doldurulmamış ya da boş alan varsa yayını durdurur.
import { readFileSync } from "node:fs";

const exempt = ["docuraUrl"]; // Adres yokken site bağlantı yerine "Yakında" yazar.

function missing(value, path = []) {
  if (typeof value === "string") return !value.trim() || /\[(DOLDURULACAK|ÖNERİ)/.test(value) ? [path.join(".")] : [];
  return Object.entries(value).flatMap(([key, child]) => missing(child, [...path, key]));
}

const found = ["company.json", "legal.json"].flatMap((file) =>
  missing(JSON.parse(readFileSync(`content/tr/${file}`, "utf8")))
    .filter((key) => !exempt.includes(key))
    .map((key) => `content/tr/${file}: ${key}`),
);

if (found.length) {
  console.error(`Yayın durduruldu, doldurulacak alanlar:\n${found.join("\n")}`);
  process.exit(1);
}
