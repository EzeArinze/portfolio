import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { pages } from "../_lib/pages";

export function PageTurner({ current }: { current: (typeof pages)[number]["href"] }) {
  const index = pages.findIndex((page) => page.href === current);
  const previous = pages[index - 1];
  const next = pages[index + 1] ?? (index > 0 ? pages[0] : undefined);
  const nextIsCover = next?.href === "/";

  return (
    <nav
      aria-label="Page turn"
      className="mx-auto flex max-w-360 justify-between gap-6 border-t border-border py-10"
    >
      {previous && (
        <Link href={previous.href} transitionTypes={["nav-back"]} className="group">
          <span className="flex items-center gap-2 font-technical text-[10px] tracking-wider text-ink-muted">
            <ArrowLeft className="size-3" strokeWidth={1.5} />
            PREVIOUS
          </span>
          <span className="mt-2 block font-editorial text-3xl group-hover:underline sm:text-4xl">
            {previous.title}
          </span>
        </Link>
      )}

      {next && (
        <Link
          href={next.href}
          transitionTypes={[nextIsCover ? "nav-back" : "nav-forward"]}
          className="group ml-auto text-right"
        >
          <span className="flex items-center justify-end gap-2 font-technical text-[10px] tracking-wider text-ink-muted">
            {nextIsCover ? "CLOSE THE BOOK" : "NEXT PAGE"}
            <ArrowRight className="size-3" strokeWidth={1.5} />
          </span>
          <span className="mt-2 block font-editorial text-3xl group-hover:underline sm:text-4xl">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
