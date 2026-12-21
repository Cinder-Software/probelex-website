# Yayın rehberi

## İlk kurulum

1. GitHub → repo → Settings → Pages → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `SITE_URL` = `https://probelex.com` (kesin alan adı).
3. `npm run check:publish`: şirket bilgisi veya yasal metin eksikse alanları listeler; yayın iş akışı bu durumda durur.
4. `main`'e push; Actions → Pages iş akışı bitince adres Settings → Pages'te görünür.

## Özel alan adı

1. `public/CNAME` dosyasına tek satır alan adını yaz (ör. `probelex.com`).
2. DNS (kayıt firması):
   - Apex `A` kayıtları: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - `AAAA` (isteğe bağlı): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - `www` → `CNAME` → `cinder-software.github.io`.
3. Settings → Pages → Custom domain'e aynı alanı gir; doğrulandıktan sonra **Enforce HTTPS**.
4. Org düzeyinde alan adı doğrulaması (Settings → Pages → Verified domains) önerilir; alan adı ele geçirmeyi önler.
5. İkinci alan adı (`.com.tr` ya da `.com`) kayıt firmasında 301 ile asıl alana yönlendirilir.

## Yerel kontrol

```bash
rtk npm run build
npx serve out
```
