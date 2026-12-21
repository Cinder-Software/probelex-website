# ADR 0001 — Statik export ve GitHub Pages

Tarih: 2026-12-21. Durum: kabul edildi.

## Bağlam

Probelex sitesi tanıtım amaçlı; kullanıcı girişi, veritabanı veya sunucu tarafı işlem yok. SEO uyumlu, hızlı ve
bakımı ucuz olmalı. Repo `Cinder-Software/probelex-website`.

## Karar

- Next.js App Router, `output: "export"`; her sayfa derlemede HTML'e dönüşür (`out/`).
- Barındırma GitHub Pages; `main`'e push'ta `.github/workflows/deploy.yml` derler ve yayınlar.
- Özel alan adı bağlanana kadar `basePath` workflow'dan (`configure-pages` çıktısı) gelir; bağlanınca boş olur.
- Canonical, sitemap ve robots kalıcı alan adını `NEXT_PUBLIC_SITE_URL` (repo değişkeni `SITE_URL`) ile kullanır.

## Sonuçlar

- Sunucu özelliği yok: API route, middleware, ISR, optimize edilen `next/image` kullanılamaz.
- Form ve analitik gerekirse harici servis gerekir (KVKK değerlendirmesiyle).
- Yönlendirmeler (ör. `.com.tr` → `.com`) DNS/kayıt firması tarafında yapılır; Pages tek alan adı bağlar.
