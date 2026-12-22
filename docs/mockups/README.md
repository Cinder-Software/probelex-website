# Ana sayfa taslakları

Durum: Taslak D seçildi ve siteye uygulandı (2026-12-22). Güncel hâl kodda; bu dosyalar karar kaydıdır.

Sorun: önceki ana sayfa şirket sitesi gibi değil, dergi yazısı ya da kampanya sayfası gibi okunuyor.

## Seçilen: Taslak D

Taslak D, C'nin girişini ve üst menüsünü A'nın sayfa düzeniyle birleştirir.

İlk üç taslak içinde şirket sitesi beklentisini en doğrudan karşılayan taslak A'dır. Menü, kısa yollar, şirket tanımı,
ürün ve künye alışılmış yerlerindedir. İkinci ürün gelince aynı satıra eklenir.

| Taslak | Güçlü yanı | Zayıf yanı | Marka rehberinde değişecek |
| --- | --- | --- | --- |
| A: Kurum | En tanıdık ve en kolay büyüyen düzen | En az şaşırtan | Başlıklar Outfit; işaretin imleci Kırmızı kalem, gövdesi koyu tonda |
| B: Mozaik | En çağdaş görünen; kısa, tek bakışta okunur | Yeni içerik eklendikçe ızgara yeniden kurulur | Başlıklar Outfit; Kırmızı kalem büyük alanda dolgu |
| C: Görsel | Markayı en güçlü gösteren; bugünkü siteye en yakın | Kurumsal bilgi aşağıda kalır | Yok |
| D: Birleşim | C'nin güçlü girişi, A'nın tanıdık ve büyüyen düzeni | Üst menü ve hareketler yeni kod ister | Başlık ölçüleri; menü ve giriş hareketleri |

Hiçbirinde el çizimi kalem izi ve düzeltilmiş kâğıt yok.

## Taslak A: Kurum

[HTML](home/a-institution.html)

![Taslak A, masaüstü](home/a-institution-desktop.webp)

<details><summary>Telefon görünümü</summary>

![Taslak A, telefon](home/a-institution-mobile.webp)

</details>

## Taslak B: Mozaik

[HTML](home/b-mosaic.html)

![Taslak B, masaüstü](home/b-mosaic-desktop.webp)

<details><summary>Telefon görünümü</summary>

![Taslak B, telefon](home/b-mosaic-mobile.webp)

</details>

## Taslak C: Görsel

[HTML](home/c-image.html)

![Taslak C, masaüstü](home/c-image-desktop.webp)

<details><summary>Telefon görünümü</summary>

![Taslak C, telefon](home/c-image-mobile.webp)

</details>

## Taslak D: Birleşim

[HTML](home/d-combined.html)

Giriş ve üst menü C'den, bölümler A'dan. Başlıklar marka rehberindeki gibi Lora. A'daki üçlü kısa yol, menüyü tekrar
ettiği için alınmadı. Şirket bilgileri tablosu da yok: bilgiler planda olduğu gibi `/company-information` sayfasında durur,
Hakkımızda sayfası ona bağlantı verir.

Hareketler (`prefers-reduced-motion` açıksa oynamaz):

| Yer | Hareket | Süre |
| --- | --- | --- |
| Üst menü | Hep görünür. Girişte saydam, kayınca beyaz; aşağı kayarken küçülür (80'den 60 px'e), yukarı kayarken büyür | 250 ms |
| Menü bağlantıları | Logodaki imleçten gelen kırmızı çizgi, gösterilen bağlantıya kayar; sonra bulunulan bölüme döner | 250 ms |
| Telefon menüsü | Düğmeden 0,95 ölçekle açılır; Escape ile kapanır | 200 ms, çıkış 160 ms |
| Giriş | Kabartma görseli yerine oturur, metin 80 ms arayla belirir | 900 ms, 500 ms |
| Bölümler | Ayraç soldan sağa çizilir, satırlar 30 ms arayla yerleşir; bir kez oynar | 600 ms, 350 ms |
| Docura görseli | Bölüm görününce alttan yükselir; fareyle üstüne gelince %2 büyür | 600 ms, 400 ms |

![Taslak D, masaüstü](home/d-combined-desktop.webp)

<details><summary>Telefon görünümü</summary>

![Taslak D, telefon](home/d-combined-mobile.webp)

</details>

## Taslak E: Koyu tema ve tema düğmesi

Durum: renkte 2 (Lacivert) seçildi (2026-12-22); düğmelerin üçü de beğenilmedi, yerine Taslak F hazırlandı.
[HTML](home/e-dark-themes.html); alttaki kutudan renk ve düğme değiştirilir.

Sorun: koyu temada zemin, giriş, kartlar ve alt bilgi aynı lacivertin yakın tonları; bölümler ayırt edilmiyor.

| Renk | Ne değişir | Zayıf yanı |
| --- | --- | --- |
| [1: Koyu gri](home/e-dark-1.webp) | Nötr gri zemin, sonda açık kâğıt bölüm, lacivert alt bilgi | Gri, marka rengi değil; giriş ağır |
| [2: Lacivert](home/e-dark-2.webp) | Lacivert kalır, tonların arası açılır | Hâlâ tek renk ailesi |
| [3: Açık giriş](home/e-dark-3.webp) | Giriş iki temada da açık kâğıt | Koyu tema isteyeni parlak ekran karşılar |
| [4: Karma](home/e-dark-4.webp) | 2'nin lacivertleri, 1'in açık bölümü | Sonda parlak bir bant var |

| Düğme | Görünüş | Sayfanın geçişi |
| --- | --- | --- |
| A: İmleç | Mürekkeple dolan kâğıt, sınırında kırmızı imleç | Kırmızı çizgi ekranı süpürür, 550 ms |
| B: Kelime | "Açık Koyu", seçilenin altında kırmızı çizgi | Yeni tema aşağıdan açılır, 550 ms |
| C: Anahtar | "Koyu" ve logodaki imleç gibi köşeli topuz | Renk anında değişir |

Kaynaklar (2026-12-22): [web.dev](https://web.dev/articles/building/a-theme-switch-component),
[Theme wipe](https://www.ahmedamr.com/lab/theme-wipe),
[View Transitions örneği](https://akashhamirwasia.com/blog/full-page-theme-toggle-animation-with-view-transitions-api/),
[NN/g](https://www.nngroup.com/articles/dark-mode-users-issues/),
[WAI-ARIA düğme](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Dribbble boş yanıt verdi, CodePen ve Behance erişimi
reddetti (403); oradaki tasarımlar görülemedi.

## Taslak F: Tema düğmesi

Durum: A (Köşe) seçildi ve siteye uygulandı (2026-12-22). [HTML](home/f-theme-toggle.html). Hepsinde hareket azaltma açıksa tema anında değişir.

| Düğme | Etkileşim | Zayıf yanı |
| --- | --- | --- |
| [A: Köşe](home/f-toggle-fold.webp) | Sağ altta kıvrık sayfa köşesi. Sürükleyince altından öbür tema görünür; bırakınca ya da tıklayınca sayfa döner | Ekranın köşesinde hep yer kaplar |
| B: Daktilo | Menüde "gündüz" yazar; imleç siler, "gece" yazar | Düğme olduğu ilk bakışta anlaşılmayabilir |
| [D: Karma](home/f-toggle-mix.webp) | Menüde kelime, sağ altta köşe. Kelimeye tıklayınca imleç yazar, ucundan mürekkep damlar; köşe çevrilince kelime kendini yazar. Telefonda yalnızca köşe | İki ayrı düğme aynı işi yapar |
| [C: Mürekkep](home/f-toggle-ink.webp) | Menüdeki damla düşer, leke sayfayı kaplar; açık temaya dönerken geri çekilir | Kurumsal site için en gösterişlisi |

Kaynaklar (2026-12-22): [Flip the theme](https://www.rauldronca.com/craft/flip-the-theme) (köşe),
[Inkshift](https://github.com/lloydaq/inkshift) ve [wet-napkin](https://github.com/mehmttth/wet-napkin-theme-changer)
(mürekkep). Daktilo için örnek bulunamadı. Sayfalar ve kodlar okundu, gösterimler çalıştırılmadı.

## Tarayıcıda açma

GitHub, HTML dosyasının yalnızca kodunu gösterir. Çalışan hâli için dalı indirip dosyaya çift tıkla:

```bash
git clone -b feat/site-pages https://github.com/Cinder-Software/probelex-website.git
open probelex-website/docs/mockups/home/a-institution.html
```

Bağlantılar sayfa içi bölümlere gider; dış bağlantılar çalışmaz; telefon menüsü yalnızca
D'de çalışır. Fontlar Google Fonts'tan yüklenir;
sitede kendi sunucumuzdan verilir.

## Araştırma

Dribbble'da üç etiket sayfasının görünen kapakları incelendi:
[corporate website](https://dribbble.com/tags/corporate-website),
[software company website](https://dribbble.com/tags/software_company_website),
[legaltech](https://dribbble.com/tags/legaltech).

- Girişte tek büyük cümle, tek düğme ve ekranı kaplayan görsel ya da renk alanı var.
- Başlıklar çoğunlukla serifsiz ve sıkı aralıklı.
- Modüler kutu ızgarası sık kullanılıyor (Taslak B'nin kaynağı).

Behance proje sayfaları otomatik erişime kapalıydı (403). Yalnızca arama sonuçlarındaki başlıklar görülebildi; tasarımlar
incelenemedi. Elle bakmak için: [yazılım şirketi siteleri](https://www.behance.net/search/projects/software%20company%20website),
[holding siteleri](https://www.behance.net/search/projects/holding%20company%20website).

Ürün sahibi şirketlerin kendi ana sayfaları da incelendi:

| Site | Görülen | Taslaklara yansıması |
| --- | --- | --- |
| [Visma](https://www.visma.com) | Koyu giriş, tek cümle, geniş kurumsal menü | A ve C'nin girişi |
| [Thomson Reuters](https://www.thomsonreuters.com/en) | Girişin altında alanlara kısa yollar | A'daki üçlü kısa yol |
| [Vela Software](https://velasoftwaregroup.com/) | Solda bölüm adı, sağda içerik; şirket tanımı en üstte | A'nın bölüm düzeni |
| [Tiny](https://www.tiny.com) | Doygun tek renk ve şirketi anlatan tek cümle | B'nin renk blokları |
| [37signals](https://37signals.com) | Ürünler menüde, ana sayfa şirketin ilkelerine ayrılmış | İlkelerin ayrı bölüm olması |

Bu sitelerdeki müşteri sayısı, haber ve ekip bölümleri alınmadı: elimizde doğrulanmış veri yok.

### Hareket araştırması

2026-12-22'de bakıldı. Dribbble otomatik erişime boş yanıt verdi (202); oradaki hareketler görülemedi. Awwwards ve
[Navbar Gallery](https://www.navbar.gallery/style/animated) açıldı, ama sayfalarda yalnızca başlık ve etiket okunabildi.
Kararlar bu yüzden şu yazılı kaynaklara dayanır:

| Kaynak | Bulgu | Taslak D'ye yansıması |
| --- | --- | --- |
| [NN/g, sabit üst menü](https://www.nngroup.com/articles/sticky-headers/) | Menü küçük ve opak olmalı; büyük menü kayınca hızlı ve yumuşak küçülebilir | Küçülen, opak menü |
| [Smashing, sabit menü](https://www.smashingmagazine.com/2023/05/sticky-menus-ux-guidelines/) | Menü alçak olmalı, az öğe taşımalı | 60 px yükseklik; dört öğe |
| [Aceternity, menü örneği](https://ui.aceternity.com/blocks/navbars/simple-navbar-with-hover-effects) | Vurgu, bağlantılar arasında kayar | Kayan kırmızı çizgi |
| [WebKit, kaydırma animasyonu](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/) | Büyük paralaks ve yakınlaşma rahatsız edebilir | Paralaks yok, hareketler küçük |

## İçerik notu

Metinler sitedeki onaylı cümlelerden uyarlandı. Yeni olanlar: "Ürünlerimizi kendi adımızla geliştirir, arkasında
dururuz.", "Birlikte çalışalım" ve kısa yol açıklamaları. Bilinmeyen şirket bilgileri `[DOLDURULACAK]` kaldı.
