# Yapılacaklar

## Açık kararlar

- [ ] Ana sayfa yönü: üç taslaktan biri seçilecek ([Taslaklar](mockups/README.md)). Öneri: Taslak A.
- [ ] Repo görünürlüğü: GitHub Pages özel (private) repoda ücretli plan ister; org planı kontrol edilecek.

## Yayın öncesi

- [ ] Site planı onayı ve sayfa içerikleri.
- [ ] `public/CNAME` ve DNS kayıtları ([Yayın rehberi](guides/deploy-guide.md)).
- [ ] Repo değişkeni `SITE_URL` (Settings → Secrets and variables → Actions → Variables).
- [ ] E-posta kesinleşince `Organization` JSON-LD'ye iletişim (`app/layout.tsx`).
- [ ] İki alan adını kaydet: probelex.com ve probelex.com.tr (2026-12-21'de ikisi de kayıtlı değildi).
- [ ] [Yasal metinler](legal/yasal-metinler-taslak.md): avukat onayı ve belgenin başındaki 8 sorunun yanıtı. Yönetici
  adları yayımlanacaksa `CLAUDE.md`'deki "gerçek kişi adı girmez" kuralına bu sayfa için istisna eklenir.
- [ ] Search Console doğrulaması.

## Yer tutucular

Sitede şu an yer tutucu görünen bilgiler. `npm run check:publish` eksikleri listeler ve tamamlanmadan yayını durdurur.

`content/tr/company.json`:

- [ ] `legalName`, `companyType`, `address`, `tradeRegistry`, `mersis`, `tax`, `capital`: resmi şirket bilgileri.
- [ ] `managers`: yönetici adları; avukata sorulan 3. soruya bağlı.
- [ ] `email`, `phone`, `kep`: iletişim bilgileri.
- [ ] `emailProvider`: e-posta hizmetinin unvanı ve ülkesi.
- [ ] `transferBasis`: yurt dışına aktarımın KVKK m. 9 dayanağı; avukat belirler.
- [ ] `court`: yetkili mahkemenin yeri.
- [ ] `docuraUrl`: geçici değer `https://docura.com.tr`. Alan adı 2026-12-21'de kayıtlı değildi; `docura.com` başkasına
  ait görünüyor. Adres kesinleşince değeri yaz, `scripts/check-publish.mjs` içindeki denetimi sil.

`content/tr/legal.json`:

- [ ] Dört yasal sayfanın yürürlük ve güncelleme tarihi: yayın günü yazılır.
