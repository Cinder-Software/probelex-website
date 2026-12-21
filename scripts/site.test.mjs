import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

export const page = (path) => readFileSync(`out${path}index.html`, "utf8");
const pages = ["/"]; // her sayfa görevi kendi rotasını ekler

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
