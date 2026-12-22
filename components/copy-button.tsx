"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyButton({ value, label, copiedLabel }: { value: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  // Pano izni yoksa düğme değişmez; adres ekranda yazılıdır.
  const copy = () => navigator.clipboard?.writeText(value).then(() => setCopied(true), () => {});
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        data-copied={copied || undefined}
        className="copy-button grid size-11 shrink-0 cursor-pointer place-items-center rounded-brand hover:bg-line"
      >
        <Copy className="size-5" />
        <Check className="size-5 text-red-pen" />
      </button>
      <span role="status" className="sr-only">
        {copied && copiedLabel}
      </span>
    </>
  );
}
