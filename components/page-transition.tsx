import { ViewTransition, type ReactNode } from "react";

// Sayfalar geçişte üst üste binerek değişir; süreler app/globals.css içinde.
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
