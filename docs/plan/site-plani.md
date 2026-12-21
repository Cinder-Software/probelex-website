# Site planı

Durum: onaylandı (2026-12-21).

## Amaç

Probelex, Docura'nın sahibi olan yazılım şirketidir. Site şirketi tanıtır ve güven verir; ürün satmaz, ziyaretçiyi
ürünün kendi sitesine gönderir. Docura'yı duyup "arkasında kim var?" diye bakan kişi ciddi bir şirket görmelidir.

Kaçınılacaklar:

- Şirketi yalnızca hukukçulara çalışan bir şirket gibi göstermek. Hukuk, yalnızca Docura anlatılırken geçer.
- Docura'nın sitesini tekrar etmek.
- Vaat, üstünlük ve karşılaştırma dili; uydurma rakam, müşteri, referans, ekip.

## Kitle

- Birincil: Docura'yı değerlendiren avukat, büro ve baro. Beklenen adım: Docura'nın sitesine geçmek.
- İkincil: iş ortağı ve kurumlar. Beklenen adım: e-posta yazmak.

## Sayfa haritası

| Rota | Türkçe başlık | Amaç |
| --- | --- | --- |
| `/` | Ana sayfa | Şirketi ve Docura'yı bir bakışta anlatmak |
| `/about` | Hakkımızda | Ne yaptığımızı ve nasıl çalıştığımızı anlatmak |
| `/contact` | İletişim | E-posta ve adres vermek |
| `/privacy` | KVKK Aydınlatma Metni | KVKK m. 10 bilgilendirmesi |
| `/cookies` | Çerez Politikası | Çerez kullanılmadığını açıklamak |
| `/terms` | Kullanım Koşulları | Fikri haklar, sorumluluk sınırı, dış bağlantılar |
| `/company-information` | Şirket Bilgileri | TTK m. 39 kapsamındaki bilgiler |
| 404 | Sayfa bulunamadı | Ana sayfaya döndürmek |

Ayrı ürün sayfası yok; ikinci ürün gelince `/products` açılır. Kariyer sayfası yok.

## Bölümler

Ortak:

- Üst menü: logo, Ürünler (`/#products`), Hakkımızda, İletişim.
- Alt bilgi: logo, sayfa bağlantıları, dört yasal sayfa, şirket unvanı.

Ana sayfa:

1. Giriş: "Titiz işler için yazılım". "Titiz" sözcüğünün altı kırmızı kalemle çizilir. Alt satır: "Probelex, Docura'yı
   geliştiren yazılım şirketidir."
2. Docura (`#products`): kısa açıklama, ürün sitesine bağlantı, kırmızı kalemle işaretlenmiş kurgu dilekçe taslağı.
   Docura'nın sitesi yayında değilse bağlantı yerine "Yakında" yazar.
3. Kapanış (koyu zemin): "Son söz sizde." ve iletişim bağlantısı.

Hakkımızda: ne yapıyoruz; nasıl çalışıyoruz (son söz kullanıcıda, veri titizlikle korunur); kâğıda kabartma basılı
Probelex işareti görseli; Şirket Bilgileri bağlantısı.

İletişim: e-posta ve adres. Form yok.

Yasal sayfalar: tek metin düzeni, güncelleme tarihi, bölüm başlıkları. Metinler avukat onayından önce yayınlanmaz.

- KVKK Aydınlatma Metni: veri sorumlusu, işlenen veriler (e-posta yazışması, barındırma hizmetinin IP kaydı), amaç ve
  hukuki sebep, saklama, yurt dışına aktarım, m. 11 hakları ve başvuru yolu.
- Çerez Politikası: sitenin çerez kullanmadığı. Yayından önce tarayıcıda doğrulanır.
- Kullanım Koşulları: fikri haklar, sorumluluk sınırı, dış bağlantılar, uygulanacak hukuk.
- Şirket Bilgileri: unvan, merkez, ticaret sicil no, MERSİS, sermaye, yöneticiler, iletişim. Bilinmeyen alan
  `[DOLDURULACAK]` kalır.

## Görsel yön

- Beyaz zemin, büyük Lora başlık; tek akılda kalan öğe kırmızı kalem izidir. Çizim bir kez oynar,
  `prefers-reduced-motion` açıksa hareketsiz görünür.
- Marka rehberine eklenecek istisnalar: girişte büyük başlık boyutu (masaüstü 92/104, telefon 46/54), Kırmızı kalem
  renginin kalem izi olarak kullanımı, Hakkımızda görselinde işaretin kabartma ve gölgeli olması.
- fal.ai yalnızca kabartma görseli ve gerekirse paylaşım görseli için kullanılır. Üretimden önce maliyet onayı alınır,
  adaylar arasından kullanıcı seçer.

Değerlendirilen yönler:

| Yön | Sonuç |
| --- | --- |
| Belge düzeni, sade giriş ve kırmızı kalem | Seçildi: hızlı açılır, logodan ve belge dünyasından doğar |
| Girişte damgalı kâğıt | Hakkımızda sayfasına taşındı |
| Fotoğraf ağırlıklı site | Elendi: daha ağır, Docura'nın açılışına benziyor |
| Ürün vitrini | Elendi: Docura'nın sitesini tekrar ediyor |
| Dilekçe düzeni | Elendi: şirketi yalnızca hukukla sınırlıyor |

## SEO

- Hedef aramalar: "Probelex", "Probelex Docura", "Docura kimin", "Docura'yı geliştiren şirket". Avukat yazılımı gibi
  ürün aramalarını Docura'nın sitesi hedefler; iki site birbiriyle yarışmaz.
- Yapılandırılmış veri: `Organization`. Docura için `SoftwareApplication` kendi sitesinde kalır.
- Ziyaret verisi Google Search Console'dan izlenir; siteye kod eklenmez.

## Kararlar

- 2026-12-21: Next.js statik export + GitHub Pages ([ADR 0001](../adr/0001-statik-export-github-pages.md)).
- 2026-12-21: Marka kimliği tasarım tuvalindeki Marka panosu ([Marka rehberi](../brand/brand-guidelines.md)).
- 2026-12-21: Site, ürün değil şirket sitesidir; hukuk vurgusu geri planda kalır.
- 2026-12-21: Ana başlık "Titiz işler için yazılım".
- 2026-12-21: Görsel yön "Sade giriş" ve kırmızı kalem.
- 2026-12-21: Yasal sayfalar eklenir: aydınlatma metni, çerez politikası, kullanım koşulları, şirket bilgileri.
- 2026-12-21: Yasal yükü azaltmak için form ve analitik yok; ikisi de sonradan eklenebilir.
- 2026-12-21: Yalnızca Türkçe; İngilizce sürüm şimdilik yok.
- 2026-12-21: Ana adres probelex.com; probelex.com.tr ona yönlenir. İki alan adı da henüz kaydedilmedi.
- 2026-12-21: Sayfa haritası ve bölümler onaylandı.
