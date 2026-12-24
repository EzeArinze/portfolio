import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Folio } from "./_components/folio";
import { PageSheet } from "./_components/page-sheet";

export const metadata: Metadata = {
  title: "Page not found — Eze Arinze",
};

export default function NotFound() {
  return (
    <PageSheet>
      <div className="mx-auto max-w-360 pb-24">
        <Folio section="Missing page" page="404" />

        <h1 className="pt-20 font-editorial text-7xl leading-[0.9] tracking-tight text-ink sm:text-9xl">
          This page was
          <br />
          torn out.
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-7 text-ink-muted">
          It may have moved, or it was never part of this volume.
        </p>

        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="mt-12 inline-flex items-center gap-2 font-technical text-[10px] tracking-wider underline underline-offset-4"
        >
          <ArrowLeft className="size-3" strokeWidth={1.5} />
          BACK TO THE COVER
        </Link>
      </div>
    </PageSheet>
  );
}
