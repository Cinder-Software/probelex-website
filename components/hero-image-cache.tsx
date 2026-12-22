"use client";

import { useEffect } from "react";
import { loadHeroImage } from "@/lib/hero-images";
import { currentTheme } from "@/lib/theme";

// Başka sayfadan ana sayfaya geçince giriş görseli hazır olsun. <link rel="prefetch"> media'yı yok sayıp dördünü de indirir.
export function HeroImageCache() {
  useEffect(() => void loadHeroImage(currentTheme()), []);
  return null;
}
