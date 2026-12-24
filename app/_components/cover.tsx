"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";

const entrance = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
} as const;

export function Cover() {
  // Next.js keeps this page alive (hidden) when you leave it, and Motion would
  // replay the entrance on return. The cleanup runs on leaving, so we switch it off.
  const [hasLeft, setHasLeft] = useState(false);
  useLayoutEffect(() => () => setHasLeft(true), []);

  return (
    <section
      key={hasLeft ? "returned" : "first-visit"}
      className="mx-auto flex min-h-[calc(100svh-89px)] max-w-360 flex-col justify-between pb-8 pt-20 sm:pt-28 lg:pt-32"
    >
      {/* MAIN COMPOSITION */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* NAME */}
        <div className="lg:col-span-8">
          <motion.p
            variants={entrance}
            initial={hasLeft ? false : "hidden"}
            animate="visible"
            className="mb-8 font-technical text-[10px] tracking-[0.18em] text-ink-muted sm:text-xs"
          >
            AN ONGOING COLLECTION OF WORK & THOUGHT
          </motion.p>

          <motion.h1
            variants={{
              hidden: {
                opacity: 0,
                y: 24,
              },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 1,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            initial={hasLeft ? false : "hidden"}
            animate="visible"
            className="font-editorial text-[clamp(5.5rem,14vw,13rem)] leading-[0.76] tracking-[-0.055em] text-ink"
          >
            Eze
            <br />
            Arinze<span className="text-ink-faint">.</span>
          </motion.h1>
        </div>

        {/* DESCRIPTION */}
        <motion.aside
          variants={entrance}
          initial={hasLeft ? false : "hidden"}
          animate="visible"
          transition={{ delay: 0.35 }}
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

      {/* PUBLICATION FOOTER */}
      <motion.div
        initial={hasLeft ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-24"
      >
        <div className="flex flex-col justify-between gap-4  py-5 sm:flex-row sm:items-center">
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

          <Link
            href="#works"
            className="group flex items-center gap-3 font-technical text-[10px] tracking-wider text-ink-muted"
          >
            EXPLORE THE ARCHIVE
            <span className="transition-transform duration-300 group-hover:translate-y-1">
              ↓
            </span>
          </Link>

          <span className="font-technical text-[10px] text-ink-light">
            2026
          </span>
        </div>
      </motion.div>
    </section>
  );
}
