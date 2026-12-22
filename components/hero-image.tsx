"use client";

import { getImageProps } from "next/image";
import { useSyncExternalStore } from "react";
import stamp from "@/app/stamp.webp";
import { heroImages, heroScript } from "@/lib/hero-images";
import { chosenTheme, subscribeTheme } from "@/lib/theme";

const { props: fallback } = getImageProps({ src: stamp, alt: "", loading: "eager", fetchPriority: "high" });

export function HeroImage({ className }: { className: string }) {
  const chosen = useSyncExternalStore(subscribeTheme, chosenTheme, () => null);
  return (
    <>
      <picture>
        {heroImages(chosen).map(({ image, size, theme, media }) => (
          <source
            key={image.src}
            media={media}
            srcSet={image.src}
            width={image.width}
            height={image.height}
            data-size={size}
            data-theme={theme}
            suppressHydrationWarning
          />
        ))}
        <img {...fallback} alt="" className={className} />
      </picture>
      <script dangerouslySetInnerHTML={{ __html: heroScript }} />
    </>
  );
}
