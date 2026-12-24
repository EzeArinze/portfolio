import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

import { CopyButton } from "../_components/copy-button";
import { Folio } from "../_components/folio";
import { PageSheet } from "../_components/page-sheet";
import { PageTurner } from "../_components/page-turner";

export const metadata: Metadata = {
  title: "Correspondence — Eze Arinze",
};

const email = "ezearinze2244@gmail.com";

const elsewhere = [
  { name: "GitHub", handle: "EzeArinze", href: "https://github.com/EzeArinze" },
  {
    name: "LinkedIn",
    handle: "eze-arinze-arz",
    href: "https://www.linkedin.com/in/eze-arinze-arz",
  },
];

export default function ContactPage() {
  return (
    <PageSheet>
      <div className="mx-auto max-w-360 pb-24">
        <Folio section="Correspondence" page="04" />

        <h1 className="pt-20 font-editorial text-7xl leading-[0.9] tracking-tight text-ink sm:text-9xl">
          Write to me.
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-7 text-ink-muted">
          About a role, a project, or something you found in these pages.
        </p>

        <div className="mt-20 border-y border-border py-10">
          <p className="mb-4 font-technical text-[10px] tracking-wider text-ink-muted">
            BY MAIL
          </p>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <a
              href={`mailto:${email}`}
              className="break-all font-editorial text-3xl underline-offset-8 hover:underline sm:text-5xl"
            >
              {email}
            </a>
            <CopyButton value={email} label="COPY ADDRESS" />
          </div>
        </div>

        <ul>
          {elsewhere.map((link) => (
            <li key={link.name} className="border-b border-border">
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-8"
              >
                <span className="font-editorial text-3xl sm:text-4xl">{link.name}</span>
                <span className="flex items-center gap-4 font-technical text-[10px] text-ink-muted">
                  {link.handle}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  >
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <PageTurner current="/contact" />
    </PageSheet>
  );
}
