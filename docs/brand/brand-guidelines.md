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
- Kalem izi: Kırmızı kalem, bir sözcüğün altını çizen ya da onu daire içine alan el çizimi iz olarak kullanılabilir
  (`components/pen-mark.tsx`). Mürekkep zeminde `red-pen-on-ink` olur. İz yalnızca süstür, anlam taşımaz; ekran
  okuyucudan gizlenir.
- Çizim animasyonu yalnızca ana sayfa girişinde, bir kez, 0,9 saniye oynar. `prefers-reduced-motion` açıksa iz çizilmiş
  halde durur.
- Kabartma: yalnızca Hakkımızda görselinde işaret, kâğıda mürekkepsiz basılmış ve gölgeli olabilir
  (`app/about/stamp.webp`, fal.ai ile üretildi). Logonun kendisine gölge ya da kabartma eklenmez.
