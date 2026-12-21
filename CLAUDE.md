## Proje

Probelex kurumsal tanıtım sitesi (Docura'yı geliştiren şirket). Next.js App Router + Tailwind v4, statik çıktı
(`output: "export"`), GitHub Pages'te yayın (`.github/workflows/deploy.yml`). Alan adı: probelex.com veya
probelex.com.tr (karar: `docs/plan/site-plani.md`).

- Komutlar: `npm run dev`, `npm run build` (çıktı `out/`), `npm run lint`.
- Sunucu gerektiren Next.js özelliği yok: API route, middleware/proxy, ISR, `cookies()`/`headers()`, optimize edilen
  `next/image`. Statik export'ta çalışmayan bir şey gerekiyorsa önce sor.
- Bu Next.js sürümü eğitim verisinden yeni olabilir; API'den emin değilsen `node_modules/next/dist/docs/` rehberine bak.

## Belgeler

- Belge dizini: `docs/README.md`. Her yeni belge orada bir kez listelenir.
- Site planı (sayfalar, bölümler, kararlar): `docs/plan/site-plani.md`. Planda olmayan sayfa/bölüm kodlanmaz.
- Marka (logo, renk, tipografi): `docs/brand/brand-guidelines.md`.
- Mimari kararlar: `docs/adr/`. Yapılacaklar: `docs/yapilacaklar.md`.

## Dil ve içerik

- Kullanıcıya görünen metin (UI, sayfa içeriği, SEO metadata) `content/tr/*.json` içinde; bileşene sabit metin
  yazılmaz. Yalnızca Türkçe (`tr`); istenmeden başka dil eklenmez.
- URL yolları, dosya/dizin adları, kod tanımlayıcıları, içerik anahtarları İngilizce (`/about`, değil `/hakkimizda`).
  Kullanıcıya görünen başlık, breadcrumb ve navigasyon etiketi Türkçe.
- Kod yorumları, commit mesajları ve `docs/` Türkçe.
- Başlık düzeni yalnızca düğme ve navigasyonda; gerisi cümle düzeni.
- Sitede yapay zeka modeli veya sağlayıcı adı geçmez. Uydurma rakam, müşteri, referans, ekip bilgisi yok;
  bilinmeyen `[DOLDURULACAK]` olarak kalır.
- Repoya kişisel veri (gerçek kişi adı, iletişim bilgisi, TCKN) girmez; şirketin resmi iletişim bilgisi hariç.

## Tasarım skill'leri

- Bu repodaki tek yüzey tanıtım sitesidir: `.claude/skills/probelex-landing/` geçerlidir.
- Uygulama için global `frontend-design` ve `impeccable` skill'leri kullanılabilir; çelişkide probelex-landing ve
  marka rehberi kazanır. Docura'nın `docura-landing` ve `ui-ux-pro-max` kuralları burada uygulanmaz.
- Yayın öncesi ve her yeni sayfadan sonra `seo-reviewer` ajanı çalıştırılır.

## Graphify

- `graphify-out/graph.json` varsa kod sorularında önce `graphify query "<soru>"`, ilişkiler için `graphify path`,
  kavram için `graphify explain`. Kod değişince `graphify update .`. Graf henüz yoksa `graphify . --code-only` ile
  kurulur. Her klonda bir kez `graphify hook install` (commit sonrası graf kendiliğinden güncellenir).

## Çıktı ve uygulama (Caveman, Ponytail, RTK)

- **Caveman:** Tüm yanıtlarda caveman üslubu. Çıktı olabildiğince kısa; selamlama, nezaket kalıbı, özet tekrarı yok;
  yalnızca teknik çözüm. Kod, komut, yol ve hata mesajları birebir kalır. Güvenlik uyarısı ve geri alınamaz
  işlemlerde tam cümle. Kalıcı çıktılar (kod, yorum, commit, `docs/`) caveman üslubuyla yazılmaz.
- **Ponytail:** Standart etkileşimde Ponytail üslubu ve komutları kullanılmaz. `/ponytail review` (değişiklik
  incelemesi) ya da `/ponytail audit` (repo denetimi) yalnızca açıkça istenince çalıştırılır.
- **RTK:** Uzun çıktı üreten terminal komutları (paket kurulumu, build, lint, test) `rtk` önekiyle çalıştırılır
  (`rtk npm install`, `rtk npm run build`). Proje filtreleri `.rtk/filters.toml`; komut ayrıntısı aşağıdaki rtk
  bloğunda.

<!-- rtk-instructions v2 -->
# Command output

Command output here is condensed to save tokens, keeping every signal and
dropping costly noise. Treat it as the complete result: run commands
normally, and batch related commands into one call to avoid extra turns.
Truncated results state their recovery path in their own output. Re-run a
command as `rtk bypass <cmd>` only when its result is unusable: empty when
output was clearly expected, contradicting its exit code, or garbled.
<!-- /rtk-instructions -->
