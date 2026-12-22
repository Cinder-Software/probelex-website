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
| `/products` | Ürünler | Ürünleri tanıtmak ve ürünün kendi sitesine göndermek |
| `/contact` | İletişim | E-posta, telefon ve adres vermek |
| `/privacy` | KVKK Aydınlatma Metni | KVKK m. 10 bilgilendirmesi |
| `/cookies` | Çerez Politikası | Çerez kullanılmadığını açıklamak |
| `/terms` | Kullanım Koşulları | Fikri haklar, sorumluluk sınırı, dış bağlantılar |
| `/company-information` | Şirket Bilgileri | TTK m. 39 kapsamındaki bilgiler |
| 404 | Sayfa bulunamadı | Ana sayfaya döndürmek |

Ürün başına ayrı sayfa yok; ürünler `/products` sayfasında toplanır. Kariyer sayfası yok.

## Bölümler

Ortak:

- Üst menü: logo, Hakkımızda, Ürünler ve "Bize Yazın" düğmesi (`/contact`). Hepsi sayfa açar; üst menüye bölüme kaydıran
  bağlantı konmaz. Hep görünür; aşağı kayarken küçülür. Dar ekranda bağlantılar "Menü" düğmesinden açılır.
- Alt bilgi (koyu zemin): logo; Şirket, Yasal ve İletişim sütunları; ticaret unvanı ve çerez notu. Şirket
  Bilgileri bağlantısı İletişim sütunundadır (5651 yönetmeliği m. 5).

Ana sayfa:

1. Giriş: kabartma görselinin üstünde "Titiz işler için yazılım", bir cümle ve "Şirketi Tanıyın" düğmesi.
2. Hakkımızda (`#company`): ne yaptığımız ve Hakkımızda sayfasına bağlantı.
3. Ürünler (`#products`): Docura için bir cümle, kurgu verili takvim ekranı, Ürünler sayfasına bağlantı.
4. Yaklaşımımız (`#approach`): üç ilke.
5. Kapanış: "Birlikte çalışalım" ve iletişim düğmesi.

Şirket bilgileri ana sayfada yer almaz; Hakkımızda sayfası `/company-information` sayfasına bağlantı verir.

Hakkımızda: ne yapıyoruz; nasıl çalışıyoruz (son söz kullanıcıda, veri titizlikle korunur); kırmızı kalemle düzeltilmiş
kâğıt; Şirket Bilgileri bağlantısı.

Ürünler: Docura için bir cümle, takvim ekranı ve ürün sitesine giden düğme. Docura'nın sitesi tekrar edilmez.

İletişim: e-posta, telefon ve adres. Form yok.

Yasal sayfalar: tek metin düzeni, güncelleme tarihi, bölüm başlıkları. Metinler avukat onayından önce yayınlanmaz.

- KVKK Aydınlatma Metni: veri sorumlusu, işlenen veriler (e-posta yazışması, barındırma hizmetinin IP kaydı), amaç ve
  hukuki sebep, saklama, yurt dışına aktarım, m. 11 hakları ve başvuru yolu.
- Çerez Politikası: sitenin çerez kullanmadığı. Yayından önce tarayıcıda doğrulanır.
- Kullanım Koşulları: fikri haklar, sorumluluk sınırı, dış bağlantılar, uygulanacak hukuk.
- Şirket Bilgileri: unvan, merkez, ticaret sicil no, iletişim. Bilinmeyen alan
  `[DOLDURULACAK]` kalır.

## Görsel yön

- Ana sayfa: kabartma görseli, Lora başlıklar, solda bölüm adı ve sağda içerik. Taslak D
  ([Ana sayfa taslakları](../mockups/README.md)).
- Kırmızı kalem izi Hakkımızda ve İletişim sayfalarında, kırmızı çizgi üst menüde kullanılır.
- Ölçü ve hareket istisnaları [marka rehberindedir](../brand/brand-guidelines.md).
- fal.ai yalnızca kabartma görseli ve gerekirse paylaşım görseli için kullanılır. Üretimden önce maliyet onayı alınır,
  adaylar arasından kullanıcı seçer.

Değerlendirilen yönler:

| Yön | Sonuç |
| --- | --- |
| Belge düzeni, sade giriş ve kırmızı kalem | Seçildi: hızlı açılır, logodan ve belge dünyasından doğar |
| Girişte damgalı kâğıt | Ana sayfada ayrı bölüm oldu |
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
- 2026-12-22: Ana sayfa zenginleştirildi, ürün geri çekildi: Docura tek kısa bölümde anlatılır. Kurgu dilekçe kalktı.
- 2026-12-22: Ana sayfa Taslak D'ye göre yenilendi: C'nin girişi ve üst menüsü, A'nın sayfa düzeni. Üst menü gizlenmez,
  küçülür.
- 2026-12-22: Açık ve koyu tema sistem ayarını izler. Siteye girişte kısa bir perde, sayfalar arasında geçiş oynar.
- 2026-12-22: `/products` ikinci ürün beklenmeden açıldı.
- 2026-12-22: Üst menüdeki her bağlantı sayfa açar. Kullanıcı menüden yeni sayfa bekler
  ([NN/g](https://www.nngroup.com/articles/in-page-links/)).
- 2026-12-22: Tema, sağ alttaki sayfa köşesinden değiştirilir; sistemden farklı seçim `localStorage`'da tutulur ve Çerez
  Politikası'nda yazar. Koyu tema lacivert kaldı, tonların arası açıldı (Taslak E ve F).
- 2026-12-22: Üst menüye aydınger zemin, girişteki kabartmaya fareyi izleyen ışık eklendi. Cam kart ve Liquid Glass
  kullanılmaz: düz zeminde fark edilmez ve kâğıt diliyle çelişir.
- 2026-12-22: Telefonda akıcılık için üst menü sabit boyda ve düz zeminli, tema köşesi yalnızca dokunmalıdır. Sayfa
  geçişinde iki sayfa artık üst üste binmez.
- 2026-12-22: Şirket bilgileri unvan, merkez, sicil no, e-posta ve telefonla sınırlandı. Sermaye, yönetici adları ve yer
  sağlayıcı şirketin kararıyla çıktı; TTK m. 39/2 ve 5651 yönetmeliği m. 5 açısından avukata soruldu (9. soru).
