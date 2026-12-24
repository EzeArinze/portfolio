"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { turnDirection } from "../_lib/pages";

const navigation = [
  { number: "01", label: "Selected works", href: "/#works" },
  { number: "02", label: "About the author", href: "/about" },
  { number: "03", label: "Technical index", href: "/technical-index" },
  { number: "04", label: "Correspondence", href: "/contact" },
];

type NavigationPanelProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function NavigationPanel({ isOpen, onClose }: NavigationPanelProps) {
  const shouldReduceMotion = useReducedMotion();
  // A future dynamic route ([slug]) will need <Suspense> around this with cacheComponents.
  const pathname = usePathname();

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.35,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          key="navigation-panel"
          id="navigation-panel"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -8,
          }}
          animate={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -8,
          }}
          transition={transition}
          aria-label="Main navigation"
          className="absolute right-0 top-full z-50 mt-4 w-[min(340px,calc(100vw-48px))] border border-border bg-paper p-6 shadow-[0_12px_40px_rgba(41,39,32,0.08)]"
        >
          <p className="mb-6 font-technical text-[10px] tracking-[0.18em] text-ink-muted">
            CONTENTS
          </p>

          <div>
            {navigation.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                transitionTypes={[turnDirection(pathname, item.href)]}
                onClick={onClose}
                className="group flex items-center justify-between border-t border-border py-4"
              >
                <span className="flex items-center gap-5">
                  <span className="font-technical text-[10px] text-ink-light">
                    {item.number}
                  </span>

                  <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                    {item.label}
                  </span>
                </span>

                <span className="text-ink-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
