import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

export const page = (path) => readFileSync(`out${path}index.html`, "utf8");
const legalPages = ["/privacy/", "/cookies/", "/terms/", "/company-information/"];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://probelex.com";
const pages = ["/", "/about/", "/products/", "/contact/", ...legalPages]; // her sayfa görevi kendi rotasını ekler

for (const path of pages) {
  test(`${path} temel SEO etiketleri`, () => {
    const html = page(path);
    assert.match(html, /<html lang="tr"/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.equal(/name="robots" content="noindex/.test(html), siteUrl.includes(".github.io")); // önizleme aranmaz
    assert.ok(html.includes(`<link rel="canonical" href="${siteUrl}${path}"`));
    assert.ok(html.includes(`property="og:image" content="${siteUrl}/brand/og.png"`));
    assert.ok(html.match(/<title>([^<]*)/)[1].length <= 60);
    assert.ok(html.match(/name="description" content="([^"]*)"/)[1].length <= 155);
    assert.ok(readFileSync("out/sitemap.xml", "utf8").includes(`<loc>${siteUrl}${path}</loc>`));
  });
}

test("çerçeve bağlantıları", () => {
  const html = page("/");
  const base = process.env.PAGES_BASE_PATH ?? ""; // Alan adı bağlanana kadar yayında /probelex-website olur.
  for (const href of ["/about/", "/products/", "/contact/", "/privacy/", "/cookies/", "/terms/", "/company-information/"])
    assert.ok(html.includes(`href="${base}${href}"`), href);
  assert.ok(html.includes('href="#content"'));
});
test("alt bilgi iletişim ve unvan gösterir", () => {
  const { phone, address, legalName } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  const footer = page("/").match(/<footer.*<\/footer>/s)[0].replace(/<!-- -->/g, "");
  for (const text of [phone, address, `© 2026 ${legalName}`]) assert.ok(footer.includes(text), text);
});

test("şirket bilgileri iletişim başlığında", () => {
  const footer = page("/").match(/<footer.*<\/footer>/s)[0];
  assert.ok(footer.indexOf('/company-information/"') > footer.indexOf(">İletişim</h2>"));
  assert.ok(page("/contact/").match(/<main.*<\/main>/s)[0].includes('/company-information/"'));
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
  assert.ok(text.includes("Birlikte çalışalım"));
  assert.ok(!/avukat|dilekçe/i.test(html.slice(html.indexOf("<main"), html.indexOf('id="products"')))); // hukuk yalnızca Docura bölümünde geçer
  assert.ok(html.includes('id="products"'));
  assert.ok(!text.includes("Hukukçular için yazılım"));
});

test("ürünler sayfası Docura'nın sitesine bağlanır", () => {
  const { docuraUrl } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  assert.ok(page("/products/").includes(`href="${docuraUrl}"`));
});

test("üst menüdeki bağlantılar sayfa açar, bölüme kaydırmaz", () => {
  const menu = page("/").match(/<nav[^>]*id="menu".*?<\/nav>/s)[0];
  assert.ok(!menu.includes("#"));
});

test("tema ve giriş görseli ilk çizimden önce belli", () => {
  const head = page("/").match(/<head>.*<\/head>/s)[0];
  assert.ok(head.includes('<meta name="color-scheme" content="light dark"'));
  assert.ok(head.indexOf('localStorage.getItem("theme")') > 0);
  const preloads = head.match(/<link rel="preload"[^>]*as="image"[^>]*>/g) ?? [];
  for (const scheme of ["light", "dark"])
    assert.equal(preloads.filter((link) => link.includes(`prefers-color-scheme: ${scheme}`)).length, 2, scheme);
});

test("iletişim bağlantısı yalnızca gerçek e-postayla üretilir", () => {
  const { email } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  const html = page("/contact/");
  assert.ok(!html.includes("mailto:["));
  if (!email.startsWith("[")) assert.ok(html.includes(`href="mailto:${email}"`));
});

test("yasal metinlerde çözülmemiş yer tutucu yok", () => {
  for (const path of legalPages)
    assert.doesNotMatch(page(path).replace(/<script.*?<\/script>/gs, ""), /\{[a-zA-Z]+\}/, path);
});
test("yasal metinlerdeki bağlantılar", () => {
  const main = (path) => page(path).match(/<main.*<\/main>/s)[0];
  const base = process.env.PAGES_BASE_PATH ?? "";
  assert.ok(main("/cookies/").includes(`href="${base}/privacy/"`));
  const { email } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  for (const path of ["/privacy/", "/cookies/", "/company-information/"])
    assert.equal(main(path).includes(`href="mailto:${email}"`), !email.startsWith("["), path);
});
test("site çerez kullanmaz, yerel depolamada yalnızca tema seçimini tutar", () => {
  const scripts = readdirSync("out/_next/static", { recursive: true }).filter((file) => file.endsWith(".js"));
  assert.ok(scripts.length);
  const sources = [...pages.map(page), ...scripts.map((file) => readFileSync(join("out/_next/static", file), "utf8"))];
  for (const source of sources)
  {
    assert.ok(!/document\.cookie|sessionStorage|googletagmanager|google-analytics/.test(source));
    for (const [, call] of source.matchAll(/localStorage\.?(.{0,24})/gs)) assert.match(call, /^(getItem\(\\*"theme|removeItem\(|setItem\()/);
  }
});

test("yayın kilidi eksik şirket ve yasal bilgide durur", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "check-publish-"));
  t.after(() => rmSync(dir, { recursive: true }));
  mkdirSync(join(dir, "content/tr"), { recursive: true });
  const check = (company, legal, siteUrl = "") => {
    writeFileSync(join(dir, "content/tr/company.json"), JSON.stringify(company));
    writeFileSync(join(dir, "content/tr/legal.json"), JSON.stringify(legal));
    return spawnSync(process.execPath, [resolve("scripts/check-publish.mjs")], { cwd: dir, encoding: "utf8", env: { ...process.env, NEXT_PUBLIC_SITE_URL: siteUrl } });
  };
  assert.equal(check({ email: "a@probelex.test", docuraUrl: "https://docura.test" }, { terms: {} }).status, 0);
  const sample = { email: "ornek@example.com" };
  assert.match(check(sample, { terms: {} }, "https://probelex.com").stderr, /company\.json: email/);
  assert.equal(check(sample, { terms: {} }, "https://cinder-software.github.io/probelex-website").status, 0);
  assert.match(check({ docuraUrl: "https://docura.com.tr" }, { terms: {} }).stderr, /company\.json: docuraUrl/);
  const blank = check({ email: " " }, { terms: {} });
  assert.equal(blank.status, 1);
  assert.match(blank.stderr, /company\.json: email/);
  const missing = check({ email: "[DOLDURULACAK]" }, { terms: { sections: [{ blocks: ["süre [ÖNERİ: 2 yıl]"] }] } });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /company\.json: email\n.*legal\.json: terms\.sections\.0\.blocks\.0/);
});
