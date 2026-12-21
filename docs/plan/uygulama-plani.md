# Probelex sitesi uygulama planı

> **Uygulayan ajan için:** ZORUNLU ALT SKILL: superpowers:subagent-driven-development veya superpowers:executing-plans.
> Adımlar `- [ ]` ile izlenir.

**Hedef:** Onaylanan site planındaki yedi sayfayı ve 404'ü statik Next.js sitesi olarak kodlamak.

**Mimari:** Metinler `content/tr/*.json` içinde durur, sayfalar bunları sunucu bileşenleriyle çizer; istemci JavaScript'i
yazılmaz. Dört yasal sayfa tek bileşenden üretilir. Testler derlenmiş `out/` çıktısını okur.

**Teknolojiler:** Next.js 16.5.3 (App Router, `output: "export"`), React 19, Tailwind v4, `node:test`. Yeni bağımlılık yok.

**Kaynak belge:** [Site planı](site-plani.md), [Yasal metinler](../legal/yasal-metinler-taslak.md),
[Marka rehberi](../brand/brand-guidelines.md). Görünüm kaynağı: onaylanan "Sade giriş" taslağı.

## Genel kurallar

- Kullanıcıya görünen metin yalnızca `content/tr/*.json` içinde. Rota ve anahtarlar İngilizce, yorum ve commit Türkçe.
- Statik export: API route, middleware, `cookies()`, `headers()` yok. Çerez, `localStorage`, analitik, form yok.
- Renk ve font yalnızca `app/globals.css` token'larıyla. Degrade, emoji, sol kenar çizgili kart yok.
- Dokunma hedefi en az 44 px, metin kontrastı en az 4.5:1, `prefers-reduced-motion` desteklenir.
- Yapay zeka modeli veya sağlayıcı adı, uydurma rakam, müşteri, ekip bilgisi yazılmaz.
- Çalışma dalı `feat/site-pages`. Push kullanıcı onayı ister.
- Her sayfa görevinin sonunda `rtk npm run lint`, `rtk npm run build`, `npm test` ve `seo-reviewer` ajanı çalışır.

## İnceleme odağı

1. `SITE_URL` repo değişkeni boşken: site `https://probelex.com` ile derlenir, çökmez (Görev 1).
2. `[DOLDURULACAK]` kalmış şirket ya da yasal metin: yayın iş akışı durur (Görev 5).
3. E-posta henüz yokken: `mailto:[DOLDURULACAK]` bağlantısı üretilmez (Görev 4).
4. Docura adresi yokken: kırık bağlantı yerine "Yakında" yazar (Görev 3).
5. 360 px genişlik ve hareket azaltma: yatay taşma olmaz, kalem izi çizilmiş halde görünür (Görev 3).

## Dosyalar

| Dosya | Sorumluluk |
| --- | --- |
| `content/tr/site.json` | Menü, alt bilgi, ana sayfa, hakkımızda, iletişim, 404 metinleri ve SEO |
| `content/tr/company.json` | Resmi şirket bilgileri, Docura adresi; tek kaynak |
| `content/tr/legal.json` | Dört yasal sayfanın metni |
| `lib/site.ts` | `SITE_URL`, içerik, `pageMetadata`, `fillCompany`, `isFilled` |
| `components/site-header.tsx`, `components/site-footer.tsx` | Ortak çerçeve |
| `components/pen-mark.tsx` | Kırmızı kalem izi |
| `components/legal-page.tsx` | Yasal sayfa düzeni |
| `app/*/page.tsx`, `app/not-found.tsx` | Sayfalar |
| `scripts/site.test.mjs` | `out/` denetimi |
| `scripts/check-publish.mjs` | Eksik bilgi varsa yayını durdurur |

---

### Görev 1: İçerik katmanı ve test altyapısı

**Dosyalar:** Değişir: `lib/site.ts`, `content/tr/site.json`, `package.json`, `app/layout.tsx`. Yeni:
`content/tr/company.json`, `scripts/site.test.mjs`.

**Üretir:**

- `SITE_URL: string`
- `company`: `{ legalName, companyType, address, tradeRegistry, mersis, tax, capital, managers, email, phone, kep, emailProvider, transferBasis, court, docuraUrl }`; hepsi `string`, bilinmeyen `"[DOLDURULACAK]"`.
- `isFilled(value: string): boolean` — değer `[` ile başlamıyorsa `true`.
- `fillCompany(text: string): string` — `{legalName}` gibi yer tutucuları `company` değeriyle değiştirir; bilinmeyen anahtarda hata atar.
- `pageMetadata(path: string, seo: { title: string; description: string }): Metadata` — canonical, Open Graph (`locale: "tr_TR"`, görsel `/brand/og.png`) ve başlık.

- [x] **Adım 1:** `feat/site-pages` dalını aç.
- [x] **Adım 2:** `package.json`'a `"test": "node --test scripts/site.test.mjs"` ekle; başarısız testi yaz:

```js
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
```

- [x] **Adım 3:** `rtk npm run build && npm test`. Beklenen: `og:image` satırında FAIL.
- [x] **Adım 4:** `lib/site.ts` işlevlerini yaz. `SITE_URL` için `??` yerine `||` kullan: iş akışı boş değişkeni `""` olarak verir.
- [x] **Adım 5:** `site.json` başlığı "Probelex | Titiz işler için yazılım", açıklaması "Probelex, Docura'yı geliştiren yazılım
  şirketidir." olur. `app/layout.tsx` `pageMetadata("/", …)` kullanır; `app/sitemap.ts` kök adresi sonunda `/` ile verir.
- [x] **Adım 6:** `public/brand/og.png` üret (1200×630): beyaz zemin, logo, "Titiz işler için yazılım", kalem izi. Yerel HTML'in
  Chrome ekran görüntüsü; fal.ai gerekmez.
- [x] **Adım 7:** `NEXT_PUBLIC_SITE_URL= rtk npm run build && npm test`. Beklenen: PASS.
- [x] **Adım 8:** Commit: `feat: içerik katmanı ve çıktı testleri`.

### Görev 2: Ortak çerçeve ve 404

**Dosyalar:** Yeni: `components/site-header.tsx`, `components/site-footer.tsx`, `app/not-found.tsx`. Değişir: `app/layout.tsx`,
`content/tr/site.json`, `scripts/site.test.mjs`.

**Üretir:** `SiteHeader()`, `SiteFooter()`; ikisi de `app/layout.tsx` içinde, `<main id="content">` sayfalarda.

- [x] **Adım 1:** Başarısız test:

```js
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
```

- [x] **Adım 2:** Derle ve testi çalıştır. Beklenen: FAIL.
- [x] **Adım 3:** Bileşenleri yaz. Menüde logo ve üç bağlantı (Ürünler, Hakkımızda, İletişim) yan yana durur; hamburger menü yok,
  360 px'e sığar. Alt bilgide sayfa ve yasal bağlantılar iki grup, altında `company.legalName` (`isFilled` değilse "Probelex").
  İlk odaklanan öğe "İçeriğe geç" bağlantısıdır.
- [x] **Adım 4:** Lint, derleme, test. Beklenen: PASS.
- [x] **Adım 5:** Commit: `feat: menü, alt bilgi ve 404 sayfası`.

### Görev 3: Ana sayfa

**Dosyalar:** Yeni: `components/pen-mark.tsx`. Değişir: `app/page.tsx`, `app/globals.css`, `content/tr/site.json`,
`docs/brand/brand-guidelines.md`, `scripts/site.test.mjs`.

**Üretir:** `PenMark({ variant, children }: { variant: "underline" | "circle"; children: ReactNode })` — metnin üstüne
`aria-hidden` SVG çizer.

- [x] **Adım 1:** Başarısız test:

```js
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
```

- [x] **Adım 2:** Derle ve testi çalıştır. Beklenen: FAIL.
- [x] **Adım 3:** Onaylanan taslağa göre üç bölümü yaz: giriş (Lora 600, 92/104; 860 px altında 46/54), `fog` zeminde Docura ve sağa
  taşan kurgu dilekçe sayfası, `ink` zeminde kapanış. Dilekçe `<figure>` olur; `figcaption` "Kurgu örnek" der.
- [x] **Adım 4:** Kalem izi yalnızca girişte bir kez çizilir (0,9 sn, CSS `stroke-dashoffset`). Animasyon
  `@media (prefers-reduced-motion: no-preference)` içindedir; dışında iz çizilmiş halde durur.
- [x] **Adım 5:** Marka rehberine istisnaları ekle: büyük başlık boyutu ve kalem izi. Kabartma istisnası Görev 6'dadır.
- [x] **Adım 6:** Lint, derleme, test. Beklenen: PASS. 360, 768 ve 1440 px ekran görüntülerinde yatay taşma olmadığına bak.
- [ ] **Adım 7:** `impeccable` detect ve `seo-reviewer`; bulguları düzelt. Commit: `feat: ana sayfa`.

### Görev 4: Hakkımızda ve İletişim

**Dosyalar:** Yeni: `app/about/page.tsx`, `app/contact/page.tsx`. Değişir: `content/tr/site.json`, `app/sitemap.ts`,
`scripts/site.test.mjs`.

- [x] **Adım 1:** `pages` dizisine `"/about/"` ve `"/contact/"` ekle; testi yaz:

```js
test("iletişim bağlantısı yalnızca gerçek e-postayla üretilir", () => {
  const { email } = JSON.parse(readFileSync("content/tr/company.json", "utf8"));
  const html = page("/contact/");
  assert.ok(!html.includes("mailto:["));
  if (!email.startsWith("[")) assert.ok(html.includes(`href="mailto:${email}"`));
});
```

- [x] **Adım 2:** Derle ve testi çalıştır. Beklenen: FAIL (dosya yok).
- [x] **Adım 3:** Hakkımızda metni, `content/tr/site.json`:
  - Başlık: "Yazılımı titizlikle geliştiriyoruz"
  - Ne yapıyoruz: "Probelex, hata payı düşük işler için yazılım geliştirir. Ürünümüz Docura, avukatların dosya, belge ve içtihat
    çalışmasını tek yerde toplar."
  - Son söz kullanıcıda: "Yazılım hazırlar, önerir ve eksikleri gösterir. Kararı kullanan kişi verir."
  - Veri titizlik ister: "Hangi verinin neden işlendiğini açıkça yazarız, gerekmeyeni istemeyiz."
  - Son satırda Şirket Bilgileri bağlantısı.
- [x] **Adım 4:** İletişim: başlık "Bize yazın", e-posta ve adres. `isFilled(company.email)` değilse e-posta düz metin görünür.
- [ ] **Adım 5:** Lint, derleme, test (PASS), `seo-reviewer`. Commit: `feat: hakkımızda ve iletişim sayfaları`.

### Görev 5: Yasal sayfalar ve yayın kilidi

**Dosyalar:** Yeni: `content/tr/legal.json`, `components/legal-page.tsx`, `app/privacy/page.tsx`, `app/cookies/page.tsx`,
`app/terms/page.tsx`, `app/company-information/page.tsx`, `scripts/check-publish.mjs`. Değişir: `app/sitemap.ts`,
`.github/workflows/deploy.yml`, `package.json`, `scripts/site.test.mjs`.

**Üretir:**

- `type LegalBlock = string | { list: string[] } | { table: { head: string[]; rows: string[][] } }`
- `type LegalDoc = { title: string; description: string; heading: string; effectiveDate: string; sections: { heading: string; blocks: LegalBlock[] }[] }`
- `LegalPage({ doc }: { doc: LegalDoc })`

- [ ] **Adım 1:** `pages` dizisine dört rotayı ekle; testi yaz:

```js
test("yasal metinlerde çözülmemiş yer tutucu yok", () => {
  for (const path of ["/privacy/", "/cookies/", "/terms/", "/company-information/"])
    assert.doesNotMatch(page(path).replace(/<script.*?<\/script>/gs, ""), /\{[a-zA-Z]+\}/, path);
});
test("site çerez ve yerel depolama kullanmaz", () => {
  for (const path of pages) assert.doesNotMatch(page(path), /document\.cookie|googletagmanager|google-analytics/);
});
```

- [ ] **Adım 2:** Derle ve testi çalıştır. Beklenen: FAIL.
- [ ] **Adım 3:** Metinleri `docs/legal/yasal-metinler-taslak.md`'den aynen `legal.json`'a taşı; şirket alanlarını `{legalName}` gibi
  yer tutucuya çevir. Avukata sorular bölümü siteye girmez. Tablolar dar ekranda kendi kutusunda kayar.
- [ ] **Adım 4:** `scripts/check-publish.mjs`: `company.json` ve `legal.json` içinde `[DOLDURULACAK` veya `[ÖNERİ` varsa anahtarları yazar,
  1 ile çıkar. `docuraUrl` muaftır. `package.json`'a `"check:publish"`, `deploy.yml`'de `npm ci` sonrasına
  `npm run check:publish`, derleme sonrasına `npm test` ekle.
- [ ] **Adım 5:** `npm run check:publish`. Beklenen: şu an çıkış kodu 1 ve eksik alan listesi.
- [ ] **Adım 6:** Lint, derleme, test (PASS), `seo-reviewer`. Commit: `feat: yasal sayfalar ve yayın kilidi`.

### Görev 6: Hakkımızda görseli (kullanıcı onayı ister)

**Dosyalar:** Yeni: `app/about/stamp.jpg`. Değişir: `app/about/page.tsx`, `content/tr/site.json`, `docs/brand/brand-guidelines.md`.

- [ ] **Adım 1:** fal.ai maliyetini hesapla ve kullanıcıya sor; onay gelmeden üretme.
- [ ] **Adım 2:** `public/brand/probelex-mark.png` girdi verilerek üç aday üret: beyaz pamuklu kâğıda mürekkepsiz kabartma, yandan yumuşak
  ışık, insan ve yazı yok. Adaylar scratchpad'e iner, repoya girmez.
- [ ] **Adım 3:** İşaretin biçimini özgün logoyla karşılaştır; bozuk adayı ele. Kullanıcı seçer.
- [ ] **Adım 4:** Seçileni en fazla 1600 px ve 200 KB olacak şekilde küçült, `next/image` statik import ile ekle (basePath'i kendisi
  çözer), Türkçe `alt` ver, marka rehberine kabartma istisnasını yaz.
- [ ] **Adım 5:** Lint, derleme, test, `seo-reviewer`. Commit: `feat: hakkımızda görseli`.

### Görev 7: Yayın öncesi denetim

- [ ] **Adım 1:** Lighthouse (mobil): Performance ≥ 95, diğerleri 100. Tarayıcıda çerez ve `localStorage` boş mu bak.
- [ ] **Adım 2:** `code-review` ve `security-review`; bulguları düzelt.
- [ ] **Adım 3:** `docs/yapilacaklar.md`'yi güncelle, `graphify update .` çalıştır.
- [ ] **Adım 4:** Yayın için kullanıcıdan beklenenler tamamsa [Yayın rehberi](../guides/deploy-guide.md) adımları birlikte yürütülür: alan adı
  kaydı, şirket bilgileri, avukat onayı, repo görünürlüğü, push onayı.
