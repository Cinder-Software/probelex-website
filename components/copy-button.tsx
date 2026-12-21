"use client";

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
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 fill-none stroke-current stroke-[1.5]">
          <path d="M7 7h9v9H7zM4 13V4h9" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 fill-none stroke-red-pen stroke-2">
          <path d="M4 10.5l4 4 8-9" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </button>
      <span role="status" className="sr-only">
        {copied && copiedLabel}
      </span>
    </>
  );
}
