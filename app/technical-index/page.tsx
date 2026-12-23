import type { Metadata } from "next";
import Link from "next/link";

import { Folio } from "../_components/folio";
import { PageSheet } from "../_components/page-sheet";
import { PageTurner } from "../_components/page-turner";

export const metadata: Metadata = {
  title: "Technical Index — Eze Arinze",
};

const sources = {
  linkVault: { label: "LinkVault", href: "/#linkvault" },
  social: { label: "Social Publishing", href: "/#social-publishing" },
  site: { label: "This site", href: "/" },
  serverFn: { label: "next-serverfn", href: "/#next-serverfn" },
  uplink: { label: "react-uplink", href: "/#react-uplink" },
};

type Source = keyof typeof sources;

// Add a term anywhere in this list; it is sorted and grouped by letter below.
const entries: [term: string, ...seenIn: Source[]][] = [
  ["Asynchronous workflows", "social"],
  ["Background jobs", "social"],
  ["Drizzle ORM", "social"],
  ["Go", "linkVault"],
  ["HTTP handlers", "linkVault"],
  ["Interfaces", "linkVault"],
  ["JSON decoding", "linkVault"],
  ["Maps", "linkVault"],
  ["Media management", "social"],
  ["Middleware", "serverFn"],
  ["Motion", "site"],
  ["Network detection", "uplink"],
  ["Next.js", "serverFn", "site"],
  ["Platform integrations", "social"],
  ["Pointers", "linkVault"],
  ["Post lifecycle", "social"],
  ["React", "social", "uplink", "site"],
  ["React hooks", "uplink"],
  ["Redirects", "linkVault"],
  ["Scheduled publishing", "social"],
  ["Schema validation", "serverFn"],
  ["Server functions", "serverFn"],
  ["Status codes", "linkVault"],
  ["Structs and methods", "linkVault"],
  ["Tailwind CSS", "site"],
  ["TanStack Start", "social"],
  ["Tigris storage", "social"],
  ["Trigger.dev", "social"],
  ["TypeScript", "serverFn", "uplink", "site"],
  ["Visit tracking", "linkVault"],
];

const letters = Object.entries(
  Object.groupBy(
    [...entries].sort(([a], [b]) => a.localeCompare(b)),
    ([term]) => term[0].toUpperCase(),
  ),
);

export default function TechnicalIndexPage() {
  return (
    <PageSheet>
      <div className="mx-auto max-w-360 pb-24">
        <Folio section="Technical index" page="03" />

        <h1 className="pt-20 font-editorial text-7xl leading-[0.9] tracking-tight text-ink sm:text-9xl">
          Index.
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-7 text-ink-muted">
          Ideas and tools, listed by where you can see them at work.
        </p>

        <div className="mt-20 gap-12 sm:columns-2 lg:columns-3">
          {letters.map(([letter, group]) => (
            <section key={letter} className="mb-10 break-inside-avoid">
              <h2 className="border-b border-ink pb-2 font-editorial text-3xl">
                {letter}
              </h2>
              <ul>
                {group!.map(([term, ...seenIn]) => (
                  <li
                    key={term}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-border py-3"
                  >
                    <span className="text-sm">{term}</span>
                    <span className="font-technical text-[10px] text-ink-muted">
                      see{" "}
                      {seenIn.map((id, i) => (
                        <span key={id}>
                          {i > 0 && ", "}
                          <Link
                            href={sources[id].href}
                            transitionTypes={["nav-back"]}
                            className="underline underline-offset-4"
                          >
                            {sources[id].label}
                          </Link>
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <PageTurner current="/technical-index" />
    </PageSheet>
  );
}
