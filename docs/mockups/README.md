# Ana sayfa taslakları

Durum: seçim bekliyor (2026-12-22). Sitenin kodu değişmedi; bunlar yalnızca taslaktır.

Sorun: mevcut ana sayfa şirket sitesi gibi değil, dergi yazısı ya da kampanya sayfası gibi okunuyor.

## Öneri: Taslak A

Şirket sitesi beklentisini en doğrudan karşılayan taslak A'dır. Menü, kısa yollar, şirket tanımı, ürün ve künye
alışılmış yerlerindedir. İkinci ürün gelince aynı satıra eklenir.

| Taslak | Güçlü yanı | Zayıf yanı | Marka rehberinde değişecek |
| --- | --- | --- | --- |
| A: Kurum | En tanıdık ve en kolay büyüyen düzen | En az şaşırtan | Başlıklar Outfit; işaretin imleci Kırmızı kalem, gövdesi koyu tonda |
| B: Mozaik | En çağdaş görünen; kısa, tek bakışta okunur | Yeni içerik eklendikçe ızgara yeniden kurulur | Başlıklar Outfit; Kırmızı kalem büyük alanda dolgu |
| C: Görsel | Markayı en güçlü gösteren; bugünkü siteye en yakın | Kurumsal bilgi aşağıda kalır | Yok |

Üçünde de el çizimi kalem izi ve düzeltilmiş kâğıt yoktur.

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

## Tarayıcıda açma

GitHub, HTML dosyasının yalnızca kodunu gösterir. Çalışan hâli için dalı indirip dosyaya çift tıkla:

```bash
git clone -b feat/site-pages https://github.com/Cinder-Software/probelex-website.git
open probelex-website/docs/mockups/home/a-institution.html
```

Bağlantılar sayfa içi bölümlere gider; telefon menüsü ve dış bağlantılar çalışmaz. Fontlar Google Fonts'tan yüklenir;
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

## İçerik notu

Metinler sitedeki onaylı cümlelerden uyarlandı. Yeni olanlar: "Ürünlerimizi kendi adımızla geliştirir, arkasında
dururuz.", "Birlikte çalışalım" ve kısa yol açıklamaları. Bilinmeyen şirket bilgileri `[DOLDURULACAK]` kaldı.
