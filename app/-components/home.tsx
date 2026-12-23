"use client";

import { useReducedMotion, motion } from "motion/react";
import { useState } from "react";

const navigation = [
  { number: "01", label: "Selected works", href: "#works" },
  { number: "02", label: "About the author", href: "#about" },
  { number: "03", label: "Technical index", href: "#index" },
  { number: "04", label: "Correspondence", href: "#contact" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <main className="relative min-h-screen overflow-hidden px-6 sm:px-10 lg:px-16">
      {/* HEADER */}
      <header className="relative z-60 mx-auto flex max-w-360 items-center justify-between border-b border-border py-7">
        <a href="/" className="font-editorial text-3xl">
          EA.
        </a>

        <div className="flex items-center gap-8">
          <span className="hidden font-technical text-[10px] tracking-wider text-ink-muted sm:block">
            PERSONAL ARCHIVE / 001
          </span>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="flex items-center gap-3 font-technical text-xs tracking-wider"
          >
            {menuOpen ? "CLOSE" : "INDEX"}

            <span className="text-lg">{menuOpen ? "×" : "+"}</span>
          </button>
        </div>
      </header>

      {/* NAVIGATION PANEL */}
      <motion.nav
        initial={false}
        animate={{
          opacity: menuOpen ? 1 : 0,
          y: menuOpen ? 0 : -10,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-hidden={!menuOpen}
        className="absolute right-6 top-24 z-60 w-[min(340px,calc(100%-48px))] border border-border bg-paper p-6 shadow-[0_12px_40px_rgba(41,39,32,0.08)] sm:right-10 lg:right-16"
      >
        <p className="mb-6 font-technical text-[10px] tracking-widest text-ink-muted">
          CONTENTS
        </p>

        <div className="flex flex-col">
          {navigation.map((item) => (
            <a
              key={item.number}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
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
                ↗
              </span>
            </a>
          ))}
        </div>
      </motion.nav>

      {/* COVER */}
      <section className="mx-auto flex min-h-[calc(100svh-89px)] max-w-360 flex-col justify-between pb-8 pt-20 sm:pt-28 lg:pt-32">
        {/* INTRODUCTION */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mb-8 font-technical text-[10px] tracking-[0.18em] text-ink-muted sm:text-xs"
            >
              AN ONGOING COLLECTION OF WORK & THOUGHT
            </motion.p>

            <motion.h1
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 24,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-editorial text-[clamp(5.5rem,14vw,13rem)] leading-[0.76] tracking-[-0.055em] text-ink"
            >
              Eze
              <br />
              Arinze<span className="text-ink-light">.</span>
            </motion.h1>
          </div>

          {/* SIDE NOTE */}
          <motion.aside
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{
              delay: reduceMotion ? 0 : 0.35,
            }}
            className="flex flex-col justify-end lg:col-span-4 lg:pb-3"
          >
            <div className="mb-5 h-px w-12 bg-ink" />

            <p className="max-w-85 text-sm leading-7 text-ink-muted sm:text-base">
              I design and engineer digital experiences, building thoughtful
              software with an interest in how things work beneath the surface.
            </p>

            <p className="mt-8 font-technical text-[10px] tracking-wider text-ink-light">
              SOFTWARE ENGINEER / NIGERIA
            </p>
          </motion.aside>
        </div>

        {/* BOTTOM INFORMATION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.6,
          }}
          className="mt-24"
        >
          <div className="flex flex-col justify-between gap-4 border-y border-border py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-technical text-[10px] tracking-wider text-ink-muted">
                CURRENTLY BASED IN
              </p>
              <p className="mt-2 text-sm">Lagos, Nigeria.</p>
            </div>

            <div className="sm:text-right">
              <p className="font-technical text-[10px] tracking-wider text-ink-muted">
                FOCUSING ON
              </p>
              <p className="mt-2 text-sm">Engineering & experimentation.</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6">
            <span className="font-technical text-[10px] text-ink-light">
              EA — VOL. 001
            </span>

            <a
              href="#works"
              className="group flex items-center gap-3 font-technical text-[10px] tracking-wider text-ink-muted"
            >
              EXPLORE THE ARCHIVE
              <span className="transition-transform duration-300 group-hover:translate-y-1">
                ↓
              </span>
            </a>

            <span className="font-technical text-[10px] text-ink-light">
              2026
            </span>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
