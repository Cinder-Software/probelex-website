# Marka rehberi

Kaynak: claude.ai'daki "Probelex logo taslakları" tasarım tuvali, Marka panosu (2026-12-21). Kod karşılıkları:
logo `components/logo.tsx`, favicon `app/icon.svg` ve `app/favicon.ico`, iOS ikonu `app/apple-icon.png`, token'lar
`app/globals.css`. Logo dosyaları (logo kit v4, SVG ve PNG): `public/brand/`.

## Logo

- Logo: işaret + "probelex" yazısı (Outfit'ten çizildi). İşaret tek başına favicon ve küçük alanlarda kullanılır.
- Tek renk: Mürekkep ya da beyaz. Eğme, esnetme, kontur, gölge yok.
- İmleç (işaretteki alt çizgi) işaretten ayrılmaz; aradaki boşluk değişmez.
- Boşluk: her yönde işaret yüksekliğinin 0,3 katı.
- Favicon ve iOS ikonu: Mürekkep zeminde beyaz işaret. Zemini olduğu için açık ve koyu sekmede okunur; temaya göre renk
  değiştirmez.
- En küçük boyut: logo 18 px yükseklik, işaret 16 px (bu boyutta favicon çizimi).

## Renkler

Site, ziyaretçinin sistem ayarına göre açık ya da koyu temada açılır. Sağ alttaki tema köşesiyle değiştirilir; sistemden
farklı seçim tarayıcıda hatırlanır. Token değerleri `app/globals.css` başındadır.

Açık tema (oran beyaza göre kontrast):

| Ad | Kod | Token | Kontrast | Kullanım |
| --- | --- | --- | --- | --- |
| Mürekkep | `#0E1A2B` | `content`, `ink` | 17.48:1 | metin, logo, düğme (`content`); alt bilgi zemini (`ink`) |
| Kırmızı kalem | `#C8402B` | `red-pen` | 4.97:1 | tek vurgu: imleç, metin içi bağlantı |
| Kurşun | `#5B6573` | `lead` | 5.91:1 | ikincil metin, alan kenarı |
| Çizgi | `#E6E8EB` | `line` | — | ayraç, kutu kenarı |
| Sis | `#F4F5F7` | `fog` | — | yüzey; sayfa zemini beyaz (`surface`) |

Koyu tema (oran zemine göre kontrast):

| Ad | Kod | Token | Kontrast |
| --- | --- | --- | --- |
| Zemin | `#0A1422` | `surface` | — |
| Metin, logo, düğme | `#FFFFFF` | `content` | 18.48:1 |
| İkincil metin | `#A9B5C4` | `lead` | 8.88:1 |
| Kırmızı kalem | `#EE6A54` | `red-pen` | 6.01:1 |
| Çizgi | `#2B405C` | `line` | — |
| Yüzey | `#1C3150` | `fog`, `sheet` | — |
| Kapanış bölümü | `#26436B` | `band` | — |
| Alt bilgi | `#050B14` | `ink` | — |

Kırmızı kalem, koyu temada `fog` üstünde yalnızca büyük yazıda kullanılır (4.25:1).

Alt bilgi iki temada da koyudur: `ink`, `ink-muted`, `line-on-ink`. Kaydırma çubuğu: `scrollbar`, açıkta `#7B8594`,
koyuda `#6F86A5`.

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

## İkonlar

Kaynak: [Lucide](https://lucide.dev) (`lucide-react`). Renk metinden gelir; ikon metnin yanında durur, yerine geçmez. Tek
istisna adı ekran okuyucuya yazılan kopyalama düğmesidir.

- Aşağı ok sayfa içinde kaydırır, sağ ok sayfa açar, çapraz ok siteden çıkar. Üstüne gelince ok kendi yönünde kıpırdar.
- Zarf: "Bize Yazın" düğmeleri ve e-posta. Telefon ve konum: İletişim sayfası.
- Boyut yanındaki yazının 1,125 katıdır. Çizgi 2, kalın yazıda 2,5; uçlar ve köşeler düzdür.
- Düğmede ikonla yazı arası 8 px'tir. Ok, yazının sonunda; diğer ikonlar başındadır.
- Üç ilkenin her birinde 26 px bir ikon vardır; masaüstünde bölüm başlığıyla aynı satırda durur.
- Navbar'daki yazılı bağlantılara ve telefon menüsünün satırlarına ikon konmaz.

## İstisnalar

- Büyük başlık: yalnızca ana sayfa girişinde Lora 600, ekrana göre 46-80 px, satır 1,08, -0.02em (`text-hero`).
- Ara başlık ölçüleri: ana sayfada bölüm adı 30/38 (`text-h2-sm`), kapanış başlığı 48/56 (telefon 34/40,
  `text-statement`). Hakkımızda bölümündeki tanıtım cümlesi Lora 500, 36/44 (telefon 30/38).
- Kâğıt `#E9E9E9` (`paper`, koyu temada `#0B1725`): yalnızca kabartma görselinin zemini.
- Menü çizgisi: logodaki imleçten gelen 3 px Kırmızı kalem çizgisi, menüde bulunulan sayfayı işaretler.
- Kalem izi: Kırmızı kalem, bir sözcüğün altını ya da üstünü çizen veya onu daire içine alan el çizimi iz olarak
  kullanılabilir (`components/pen-mark.tsx`). İz süstür; ekran okuyucudan
  gizlenir.
- Düzeltilmiş kâğıt (`components/correction-sheet.tsx`): üstü çizilen sözcüğün yerine geçen Kırmızı kalem renginde Lora
  italik yazılır. Kâğıt hafifçe eğik durabilir; yalnızca Hakkımızda'da kullanılır.
- Kâğıttaki kalem izi sayfa açılınca bir kez çizilir. `prefers-reduced-motion` açıksa baştan çizilidir.
- Kabartma: yalnızca ana sayfa görselinde işaret, kâğıda mürekkepsiz basılmış ve gölgeli olabilir (`app/stamp.webp`,
  geniş ekranda `app/stamp-wide.webp`, fal.ai ile üretildi; koyu tema için
  `-dark` kopyaları aynı görselin renk eğrisiyle koyulaştırılmış hâlidir). Logonun kendisine gölge ya da kabartma eklenmez.

## Hareket

Değerler `app/globals.css` içindeki hareket token'larındadır. `prefers-reduced-motion` açıksa yer değiştirme ve ölçek
hareketi oynamaz.

Sitede kullanılanlar:

- Giriş `ease-out`, yer değiştirme `ease-in-out`. Sekme (bounce) yok.
- Giriş 200 ms, çıkış 160 ms (%20 kısa).
- Siteye giriş: tema zemininde işaret belirir, imleci bir kez yanıp söner, perde yukarı açılır; yaklaşık 900 ms. Yalnızca
  tam sayfa yüklemesinde oynar (`components/entry-curtain.tsx`).
- Sayfa geçişi: eski sayfa hemen kalkar, yenisi 200 ms'de 12 px alttan yerleşir. İki sayfa üst üste görünmez, üst menü
  yerinde kalır (`components/page-transition.tsx`).
- Basılan bağlantı ve düğme 0,97'ye küçülür.
- Üst menü geniş ekranda aşağı kayarken 80 px'ten 60 px'e küçülür, yukarı kayarken büyür; 250 ms. Telefonda 68 px'te sabittir.
- Kayınca üst menünün zemini aydınger olur: %80 opak tema zemini, arkası 14 px bulanık.
  Telefonda kaydırma akıcı kalsın diye, saydamlığı azaltma ayarında da düz renktir. Başka yerde cam efekti kullanılmaz.
- Menü çizgisi üstüne gelinen bağlantıya kayar, sonra bulunulan sayfaya döner; 250 ms.
- Telefon menüsü 0,95 ölçekten başlar, onu açan düğmeden çıkar ve ona döner.
- Ana sayfa girişinde kabartma görseli 900 ms'de yerine oturur, metin 80 ms arayla yükselir. Opaklık
  oynamaz; LCP'yi geciktirir.
- Girişteki kabartmanın ışığı fareyi yumuşak izler, fare çıkınca söner. Telefonda ve hareket kapalıyken görsel sabittir.
  Giriş görseli değişirse işaretin görseldeki yeri yeniden ölçülür (`components/hero-light.tsx`).
- Bölüm ayracı soldan sağa çizilir (600 ms), satırlar 30 ms arayla yerleşir. Docura görseli alttan yükselir (600 ms),
  üstüne gelince %2 büyür.
- Kalem izi maskeyle soldan sağa açılır; telefonda 250 ms'de solarak belirir.
- Kopyalama düğmesinde simgeler bulanıklaşarak yer değiştirir, başarı bir kez nabız atar.
- Tema köşesi: 48 px kıvrık sayfa köşesi, üstüne gelince 72 px. Sürükleyince altından öbür tema görünür; kısa kenarın
  %30'unu geçince bırakılırsa ya da tıklanırsa sayfa 750 ms'de döner. Sürükleme yalnızca
  fareyledir; telefonda köşeye dokunulur, köşeden başlayan kaydırma sayfayı kaydırır. Hareket kapalıysa tema anında değişir
  (`components/theme-corner.tsx`).
- Sayfa kaydırma çubuğu içeriğin üstünde durur, yer kaplamaz ve kullanılmayınca gizlenir. Yatay kayan tabloda hep görünür.

İleride eklenirse uyulacaklar:

- Anahtar düğmesinin topuzu hareket ederken %12 uzar.
- Sürüklenen öğe parmağı gecikmesiz izler; sınırı aşınca lastik gibi direnir.
