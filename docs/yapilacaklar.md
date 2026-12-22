# Yapılacaklar

## Açık kararlar

- [ ] Repo görünürlüğü: GitHub Pages özel (private) repoda ücretli plan ister; org planı kontrol edilecek.

## Yayın öncesi

- [ ] Site planı onayı ve sayfa içerikleri.
- [ ] `public/CNAME` ve DNS kayıtları ([Yayın rehberi](guides/deploy-guide.md)).
- [ ] Repo değişkeni `SITE_URL` (Settings → Secrets and variables → Actions → Variables).
- [ ] E-posta kesinleşince `Organization` JSON-LD'ye iletişim (`app/layout.tsx`).
- [ ] İki alan adını kaydet: probelex.com ve probelex.com.tr (2026-12-21'de ikisi de kayıtlı değildi).
- [ ] [Yasal metinler](legal/yasal-metinler-taslak.md): avukat onayı ve belgenin başındaki 9 sorunun yanıtı. Yönetici
  adları yayımlanacaksa `CLAUDE.md`'deki "gerçek kişi adı girmez" kuralına bu sayfa için istisna eklenir.
- [ ] Çerez Politikası'ndaki tema seçimi cümlesi (yerel depolama, 2026-12-22): avukat onayı.
- [ ] Search Console doğrulaması.

## Yer tutucular

2026-12-22: Alanlara önizleme için örnek değer yazıldı ("Örnek Yazılım Anonim Şirketi", `example.com`). Önizleme yalnızca
GitHub adresinde ve arama motorlarına kapalı yayınlanır; `SITE_URL` gerçek alan adı olunca yayın kilidi bu değerlerde durur.

Sitede şu an yer tutucu görünen bilgiler. `npm run check:publish` eksikleri listeler ve tamamlanmadan yayını durdurur.

`content/tr/company.json`:

- [ ] `legalName`, `address`, `tradeRegistry`: resmi şirket bilgileri.
- [ ] `email`, `phone`: iletişim bilgileri.
- [ ] `docuraUrl`: geçici değer `https://docura.com.tr`. Alan adı 2026-12-21'de kayıtlı değildi; `docura.com` başkasına
  ait görünüyor. Adres kesinleşince değeri yaz, `scripts/check-publish.mjs` içindeki denetimi sil.

`content/tr/legal.json`:

- [ ] Dört yasal sayfanın yürürlük ve güncelleme tarihi: yayın günü yazılır.
