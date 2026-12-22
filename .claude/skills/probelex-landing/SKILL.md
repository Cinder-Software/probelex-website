---
name: probelex-landing
description: Probelex kurumsal tanıtım sitesinin (probelex.com) tasarım, içerik ve SEO kuralları. Sayfa, bölüm, hero, tipografi, renk, logo kullanımı, metin üslubu, meta etiketleri, yapılandırılmış veri ve performans işlerinde kullan. Docura ürün sitesi veya app ekranları için kullanma.
---

# probelex-landing

Probelex, Docura'yı geliştiren yazılım şirketi. Bu site şirketi tanıtır; ürün (Docura) sitesinin yerini almaz,
ona bağlantı verir. Ton: kurumsal, sakin, kesin. Hukuk metni ciddiyeti, yazılım şirketi netliği.

Kaynaklar (önce bunları oku):
- Site planı: `docs/plan/site-plani.md` (sayfalar, bölümler, onaylı kararlar). Planda olmayan sayfa ya da bölüm
  ekleme; önce plana eklet.
- Marka: `docs/brand/brand-guidelines.md` (logo, renk, tipografi; kaynağı tasarım tuvali).
- SEO denetim listesi: `references/seo-checklist.md`.

## Görsel kurallar (marka panosundan)

- Zemin beyaz; yüzey Sis `#F4F5F7`; metin Mürekkep `#0E1A2B`; ikincil metin Kurşun `#5B6573`; çizgi `#E6E8EB`.
- Tek vurgu Kırmızı kalem `#C8402B`: imleç, metin içi bağlantı. Düğme dolgusu, büyük alan, degrade için kullanılmaz.
- Koyu bölüm: zemin Mürekkep, metin beyaz, ikincil `#A9B1BC`, vurgu `#EE6A54`, çizgi `#2A3A50`.
- Tipografi: Lora 600 başlık (500/italik alıntı ve hukuk metni), Outfit 400 gövde / 600 düğme ve arayüz,
  JetBrains Mono 500 yalnız veri (dosya no, kod). Ölçek: H1 56/60, H2 36/44, H3 24/32, gövde 17/28, küçük 14/22.
- Köşe 6 px (`rounded-brand`). Degrade, emoji, sol kenar çizgili kart yok. Cam efekti yalnızca üst menünün
  aydınger zemininde (`--vellum`); kartta ve bölümde kullanılmaz.
- Logo: tek renk (Mürekkep ya da beyaz), en az 18 px yükseklik; işaret en az 16 px. Eğme, kontur, gölge yok.
  Bileşen: `components/logo.tsx`.
- Kontrast: metin en az 4.5:1. Dokunma hedefi en az 44 px. `prefers-reduced-motion` desteklenir.
- Token'lar `app/globals.css` içindeki `@theme` bloğundadır; renk ve fontu doğrudan sınıfa yazma, token kullan.

## İçerik ve metin

- Kullanıcıya görünen her metin `content/tr/*.json` içinde; bileşene sabit Türkçe metin yazılmaz.
- Başlık düzeni yalnızca düğme ve navigasyonda; başlıklar ve gövde cümle düzeninde.
- Uydurma rakam, müşteri, referans, ödül, ekip üyesi yok. Bilinmeyen bilgi `[DOLDURULACAK]` olarak kalır ve
  `docs/yapilacaklar.md`'ye yazılır.
- Yapay zeka modeli veya sağlayıcı adı sitede geçmez.
- Avukatlık reklam yasağı (Avukatlık Kanunu m. 55) avukatları bağlar; şirket sitesi de avukat adına vaat, "en iyi",
  karşılaştırmalı üstünlük dili kullanmaz.

## Teknik

- Next.js App Router, `output: "export"` (GitHub Pages). Sunucu gerektiren özellik yok: API route, middleware,
  ISR, `cookies()`/`headers()`, optimize edilen `next/image` kullanılmaz.
- Her sayfa `metadata` (title, description, canonical) verir; yeni sayfa `app/sitemap.ts`'e eklenir.
- URL ve dosya adları İngilizce (`/about`, `/contact`); görünen başlıklar Türkçe.
- Bitti demeden: `npm run lint`, `npm run build`, `out/` içinde meta kontrolü (`references/seo-checklist.md`).
