"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="cursor-pointer border border-border px-4 py-3 font-technical text-[10px] tracking-wider text-ink-muted transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
    >
      <span aria-live="polite">{copied ? "COPIED ✓" : "COPY ADDRESS"}</span>
    </button>
  );
}
