"use client";

import { Plus, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NavigationPanel } from "./navigation-panel";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Element;

      // The button toggles the menu itself, so it doesn't count as "outside".
      if (buttonRef.current?.contains(target)) return;
      if (target.closest("#navigation-panel")) return;

      setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="relative z-50 mx-auto flex max-w-360 items-center justify-between border-b border-border py-7"
    >
      <Link
        href="/"
        transitionTypes={["nav-back"]}
        aria-label="Eze Arinze home"
      >
        <span className="font-editorial text-3xl">EA.</span>
      </Link>

      <div className="flex items-center gap-8">
        <span className="hidden font-technical text-[10px] tracking-wider text-ink-muted sm:block">
          PERSONAL ARCHIVE / 001
        </span>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="navigation-panel"
          className="flex items-center justify-center gap-3 font-technical text-xs tracking-wider cursor-pointer"
        >
          {isOpen ? "CLOSE" : "CONTENTS"}

          {isOpen ? (
            <X className="size-4" strokeWidth={1.5} />
          ) : (
            <Plus className="size-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      <NavigationPanel isOpen={isOpen} onClose={closeMenu} />
    </header>
  );
}
