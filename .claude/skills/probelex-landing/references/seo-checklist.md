# SEO ve yayın denetim listesi

Her yeni ya da değişen sayfa için `npm run build` sonrası `out/` üzerinde kontrol edilir.

## Sayfa başına

- [ ] `<html lang="tr">`.
- [ ] Benzersiz `<title>` (≤ 60 karakter) ve `meta description` (≤ 155 karakter), içerik katmanından.
- [ ] `<link rel="canonical">` kalıcı alan adını gösterir (`NEXT_PUBLIC_SITE_URL`).
- [ ] Open Graph: `og:title`, `og:description`, `og:locale=tr_TR`, `og:image` (1200×630).
- [ ] Tek `<h1>`; başlık sırası atlamaz.
- [ ] Görsellerde `alt`; dekoratif görsel `alt=""`.
- [ ] Sayfa `app/sitemap.ts`'te listelenir.

## Site geneli

- [ ] `robots.txt` sitemap'i gösterir.
- [ ] `Organization` JSON-LD (ad, url, logo, iletişim kesinleşince `contactPoint`).
- [ ] `404.html` çalışır.
- [ ] Lighthouse (mobil): Performance ≥ 95, SEO 100, Accessibility 100, Best Practices 100.
- [ ] LCP < 2,5 sn, CLS < 0,1; fontlar `next/font` ile self-host.
- [ ] Özel alan adında HTTPS zorunlu (Pages ayarı) ve `www` yönlendirmesi.
- [ ] Google Search Console ve Bing Webmaster doğrulaması (alan adı kesinleşince).
