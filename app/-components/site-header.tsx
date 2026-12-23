"use client";

import { useEffect, useState } from "react";
import { NavigationPanel } from "./navigation-panel";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="relative z-50 mx-auto flex max-w-360 items-center justify-between border-b border-border py-7">
      <a href="/" aria-label="Eze Arinze home">
        <span className="font-editorial text-3xl">EA.</span>
      </a>

      <div className="flex items-center gap-8">
        <span className="hidden font-technical text-[10px] tracking-wider text-ink-muted sm:block">
          PERSONAL ARCHIVE / 001
        </span>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="navigation-panel"
          className="flex items-center justify-center gap-3 font-technical text-xs tracking-wider"
        >
          {isOpen ? "CLOSE" : "INDEX"}

          <span className="text-lg" aria-hidden="true">
            {isOpen ? "×" : "+"}
          </span>
        </button>
      </div>

      <NavigationPanel isOpen={isOpen} onClose={closeMenu} />
    </header>
  );
}
