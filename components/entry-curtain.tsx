"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/logo";
import { site } from "@/lib/site";

// Siteye ilk girişte oynayan perde (app/globals.css). Animasyon bitince ya da hareket kapalıysa kaldırılır.
export function EntryCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const animation = ref.current?.getAnimations()[0];
    Promise.resolve(animation?.finished).then(
      () => setDone(true),
      () => {},
    );
  }, []);
  if (done) return null;
  return (
    <div ref={ref} aria-hidden="true" className="entry">
      <LogoMark label={site.logoLabel} className="h-14 w-auto" />
    </div>
  );
}
