# Marka rehberi

Kaynak: claude.ai'daki "Probelex logo taslakları" tasarım tuvali, Marka panosu (2026-12-21). Kod karşılıkları:
logo `components/logo.tsx`, favicon `app/icon.svg` ve `app/favicon.ico`, iOS ikonu `app/apple-icon.png`, token'lar
`app/globals.css`. Logo dosyaları (logo kit v4, SVG ve PNG): `public/brand/`.

## Logo

- Logo: işaret + "probelex" yazısı (Outfit'ten çizildi). İşaret tek başına favicon ve küçük alanlarda kullanılır.
- Tek renk: Mürekkep ya da beyaz. Eğme, esnetme, kontur, gölge yok.
- İmleç (işaretteki alt çizgi) işaretten ayrılmaz; aradaki boşluk değişmez.
- Boşluk: her yönde işaret yüksekliğinin 0,3 katı.
- En küçük boyut: logo 18 px yükseklik, işaret 16 px (bu boyutta favicon çizimi).

## Renkler

Açık zeminde (oran beyaza göre kontrast):

| Ad | Kod | Token | Kontrast | Kullanım |
| --- | --- | --- | --- | --- |
| Mürekkep | `#0E1A2B` | `ink` | 17.48:1 | metin, logo, koyu zemin |
| Kırmızı kalem | `#C8402B` | `red-pen` | 4.97:1 | tek vurgu: imleç, metin içi bağlantı |
| Kurşun | `#5B6573` | `lead` | 5.91:1 | ikincil metin, alan kenarı |
| Çizgi | `#E6E8EB` | `line` | — | ayraç, kutu kenarı |
| Sis | `#F4F5F7` | `fog` | — | yüzey; sayfa zemini beyaz |

Koyu zeminde (Mürekkep üstünde):

| Ad | Kod | Token | Kontrast |
| --- | --- | --- | --- |
| Metin | `#FFFFFF` | — | 17.48:1 |
| İkincil metin | `#A9B1BC` | `ink-muted` | 8.08:1 |
| Bağlantı ve imleç | `#EE6A54` | `red-pen-on-ink` | 5.68:1 |
| Çizgi | `#2A3A50` | `line-on-ink` | — |

Metin için alt sınır 4.5:1.

## Tipografi

- Lora: 600 başlıklar; 500 ve italik hukuk metni, alıntı.
- Outfit: 400 gövde, 600 düğme ve arayüz.
- JetBrains Mono: 500, yalnız veri (dosya numarası, renk kodu, kod).

| Stil | Boyut/satır | Font |
| --- | --- | --- |
| H1 | 56/60, -0.01em | Lora 600 |
| H2 | 36/44 | Lora 600 |
| H3 | 24/32 | Lora 600 |
| Gövde | 17/28 | Outfit 400 |
| Küçük | 14/22 | Outfit 400 |
| Veri | 13/20 | JetBrains Mono 500 |

Köşe yarıçapı: 6 px.

## İstisnalar

- Büyük başlık: yalnızca ana sayfa girişinde Lora 600, 92/104, -0.02em; 860 px altında 46/54 (`text-hero`,
  `text-hero-sm`).
- Ara başlık ölçüleri: ana sayfada bölüm başlığı 48/56 (telefon 34/40, `text-statement`), ilke başlığı 30/38
  (`text-h2-sm`), kabartma görselinin üstündeki cümle 40/50.
- Kalem izi: Kırmızı kalem, bir sözcüğün altını ya da üstünü çizen veya onu daire içine alan el çizimi iz olarak
  kullanılabilir (`components/pen-mark.tsx`). Mürekkep zeminde `red-pen-on-ink` olur. İz süstür; ekran okuyucudan
  gizlenir.
- Düzeltilmiş kâğıt (`components/correction-sheet.tsx`): üstü çizilen sözcüğün yerine geçen Kırmızı kalem renginde Lora
  italik yazılır. Kâğıt hafifçe eğik durabilir; yalnızca ana sayfa girişinde ve Hakkımızda'da kullanılır.
- Kalem izi, sayfa açılınca ya da bölüm görünür olunca bir kez çizilir. `prefers-reduced-motion` açıksa baştan çizilidir.
- Kabartma: yalnızca ana sayfa görselinde işaret, kâğıda mürekkepsiz basılmış ve gölgeli olabilir (`app/stamp.webp`,
  fal.ai ile üretildi). Logonun kendisine gölge ya da kabartma eklenmez.

## Hareket

Değerler `app/globals.css` içindeki hareket token'larındadır. `prefers-reduced-motion` açıksa yer değiştirme ve ölçek
hareketi oynamaz.

Sitede kullanılanlar:

- Giriş `ease-out`, yer değiştirme `ease-in-out`. Sekme (bounce) yok.
- Giriş 200 ms, çıkış 160 ms (%20 kısa). Eski ve yeni sayfa geçişte üst üste biner.
- Basılan bağlantı ve düğme 0,97'ye küçülür.
- Satırlar 30 ms arayla yerleşir; kalem izi maskeyle soldan sağa açılır.
- Düzeltilmiş kâğıt, ana sayfa ile Hakkımızda arasında aynı öğe olarak yay çizerek taşınır.
- Kopyalama düğmesinde simgeler bulanıklaşarak yer değiştirir, başarı bir kez nabız atar.
- Sayfa kaydırma çubuğu ince durur ve kullanılmayınca gizlenir. Yatay kayan tabloda hep görünür.

İleride eklenirse uyulacaklar:

- Açılır menü 150-250 ms; 0,95 ölçekten başlar, onu açan düğmeden çıkar ve ona döner.
- Anahtar düğmesinin topuzu hareket ederken %12 uzar.
- Sürüklenen öğe parmağı gecikmesiz izler; sınırı aşınca lastik gibi direnir.
