import { ViewTransition } from "react";
import { LogoMark } from "@/components/logo";
import { PenMark } from "@/components/pen-mark";
import { site } from "@/lib/site";

type Correction = { text: string; wrong: string; right: string };

// Kırmızı kalemle düzeltilmiş kâğıt. Ana sayfa ile Hakkımızda arasında geçerken aynı kâğıt yer değiştirir.
// Ekran okuyucu yalnızca düzeltilmiş cümleyi okur.
export function CorrectionSheet({ corrections, className = "" }: { corrections: Correction[]; className?: string }) {
  return (
    <ViewTransition name="correction-sheet" share="sheet" default="none">
      <div
        className={`corrections rotate-[1.6deg] bg-white px-7 pb-11 pt-10 font-serif text-[1.3125rem] font-medium leading-8 shadow-sheet sm:px-14 sm:pb-18 sm:pt-16 sm:text-3xl sm:leading-11 ${className}`}
      >
        <div aria-hidden="true">
          <LogoMark label={site.logoLabel} className="h-9 w-auto" />
        </div>
        {corrections.map(({ text, wrong, right }) => (
          <p key={text} className="mt-11 sm:mt-12">
            {text}{" "}
            <span className="relative whitespace-nowrap">
              <del aria-hidden="true" className="text-lead no-underline">
                <PenMark variant="strike">{wrong}</PenMark>
              </del>
              <ins className="absolute -top-[0.95em] left-0 font-serif-italic italic leading-none text-red-pen no-underline">
                {right}
              </ins>
            </span>
          </p>
        ))}
      </div>
    </ViewTransition>
  );
}
