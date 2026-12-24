"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";

type CopyButtonProps = {
  value: string;
  label?: string;
};

export function CopyButton({ value, label = "COPY" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 cursor-pointer border border-border px-4 py-3 font-technical text-[10px] tracking-wider text-ink-muted transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
    >
      <span aria-live="polite" className="inline-flex items-center gap-2">
        {copied ? "COPIED" : label}
        {copied && (
          <Check aria-hidden="true" className="size-3" strokeWidth={2} />
        )}
      </span>
    </button>
  );
}
