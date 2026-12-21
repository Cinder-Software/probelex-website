import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

export const page = (path) => readFileSync(`out${path}index.html`, "utf8");
const pages = ["/", "/about/", "/contact/"]; // her sayfa görevi kendi rotasını ekler

for (const path of pages) {
  test(`${path} temel SEO etiketleri`, () => {
    const html = page(path);
    assert.match(html, /<html lang="tr"/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="https://probelex.com${path}"`));
    assert.match(html, /property="og:image" content="https:\/\/probelex\.com\/brand\/og\.png"/);
    assert.ok(html.match(/<title>([^<]*)/)[1].length <= 60);
    assert.ok(html.match(/name="description" content="([^"]*)"/)[1].length <= 155);
    assert.ok(readFileSync("out/sitemap.xml", "utf8").includes(`<loc>https://probelex.com${path}</loc>`));
  });
}

test("çerçeve bağlantıları", () => {
  const html = page("/");
  for (const href of ["/#products", "/about/", "/contact/", "/privacy/", "/cookies/", "/terms/", "/company-information/"])
    assert.ok(html.includes(`href="${href}"`), href);
  assert.ok(html.includes('href="#content"'));
});
test("404 ana sayfaya döndürür", () => {
  const html = readFileSync("out/404.html", "utf8");
  assert.ok(html.includes("Sayfa bulunamadı"));
  assert.ok(html.includes("Ana Sayfaya Dön"));
});
test("ana sayfa içeriği", () => {
  const html = page("/");
  const text = html.replace(/<svg.*?<\/svg>/gs, "").replace(/<[^>]+>/g, "");
  assert.ok(text.includes("Titiz işler için yazılım"));
  assert.ok(text.includes("Son söz sizde."));
  assert.ok(html.includes('id="products"'));
  assert.ok(!text.includes("Hukukçular için yazılım"));
  const { docuraUrl } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  if (docuraUrl.startsWith("[")) assert.ok(text.includes("Yakında"));
  else assert.ok(html.includes(`href="${docuraUrl}"`));
});

test("iletişim bağlantısı yalnızca gerçek e-postayla üretilir", () => {
  const { email } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  const html = page("/contact/");
  assert.ok(!html.includes("mailto:["));
  if (!email.startsWith("[")) assert.ok(html.includes(`href="mailto:${email}"`));
});
