import stampDark from "@/app/stamp-dark.webp";
import stampWideDark from "@/app/stamp-wide-dark.webp";
import stampWide from "@/app/stamp-wide.webp";
import stamp from "@/app/stamp.webp";
import type { Theme } from "@/lib/theme";

const NARROW = "(width < 860px)";
const WIDE = "(width >= 860px)";

const images = [
  { image: stamp, size: NARROW, theme: "light" },
  { image: stampDark, size: NARROW, theme: "dark" },
  { image: stampWide, size: WIDE, theme: "light" },
  { image: stampWideDark, size: WIDE, theme: "dark" },
];

// Ana sayfa girişinin görseli. Sorgular birbirini dışlar: tarayıcı yalnızca ekranına ve temasına uyanı seçer.
// Tema seçilmemişse (null) sistem ayarı geçerlidir.
export function heroImages(chosen: Theme | null) {
  return images.map(({ image, size, theme }) => ({
    image,
    size,
    theme,
    media: chosen === null ? `${size} and (prefers-color-scheme: ${theme})` : chosen === theme ? size : "not all",
  }));
}

export async function loadHeroImage(theme: Theme) {
  const match = heroImages(theme).find(({ media }) => window.matchMedia(media).matches);
  if (!match) return;
  const image = new Image();
  image.src = match.image.src;
  await image.decode().catch(() => {});
}

// Kayıtlı tema sistemden farklıysa doğru görseli React'ten önce, ilk çizimde seçtirir.
export const heroScript = `(function(t){if(t)document.querySelectorAll(".hero source").forEach(function(s){s.media=s.dataset.theme===t?s.dataset.size:"not all"})})(document.documentElement.dataset.theme)`;
