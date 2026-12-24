import { Folio } from "@/app/_components/folio";
import { CaseStudySection } from "@/app/_lib/case-studies";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

// Sets `backticked` words as code.
function inline(text: string) {
  return text
    .split("`")
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

export function CaseStudy({
  title,
  page,
  standfirst,
  details,
  links,
  backTo,
  sections,
}: {
  title: string;
  page: string;
  standfirst: string;
  details: string[];
  links: { label: string; href: string }[];
  backTo: string;
  sections: CaseStudySection[];
}) {
  // Figures are numbered through the whole study.
  const figures = sections.flatMap((section) => section.figures ?? []);

  return (
    <article className="mx-auto max-w-360 pb-24">
      <Folio section="Case study" page={page} />

      <h1 className="wrap-break-word pt-20 font-editorial text-6xl leading-[0.9] tracking-tight text-ink sm:text-9xl">
        {title}
      </h1>
      <p className="mt-8 max-w-xl text-base leading-8 text-ink-muted">
        {standfirst}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-border py-4 font-technical text-[10px] tracking-wider text-ink-muted">
        {details.map((detail) => (
          <span key={detail}>{detail}</span>
        ))}
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-ink underline underline-offset-4"
          >
            {link.label}
            <ArrowUpRight className="size-3" strokeWidth={1.5} />
          </Link>
        ))}
      </div>

      {sections.map((section) => (
        <section
          key={section.heading}
          className="mt-20 grid gap-6 lg:grid-cols-12"
        >
          <h2 className="font-editorial text-3xl leading-tight lg:col-span-3">
            {section.heading}
          </h2>

          <div className="min-w-0 space-y-6 text-base leading-8 lg:col-span-6">
            {section.paragraphs?.map((text) => (
              <p key={text}>{inline(text)}</p>
            ))}

            {section.figures?.map((figure) => (
              <figure key={figure.caption}>
                <pre className="overflow-x-auto bg-paper-dark p-5 font-technical text-xs leading-6">
                  <code>{figure.code}</code>
                </pre>
                <figcaption className="mt-3 font-technical text-[10px] leading-5 text-ink-muted">
                  Fig. {figures.indexOf(figure) + 1} — {figure.caption}
                </figcaption>
              </figure>
            ))}

            {section.closing && <p>{inline(section.closing)}</p>}
          </div>

          {section.note && (
            <aside className="self-start border-t border-ink pt-4 text-xs leading-6 text-ink-muted lg:col-span-2 lg:col-start-11">
              {inline(section.note)}
            </aside>
          )}
        </section>
      ))}

      <Link
        href={backTo}
        transitionTypes={["nav-back"]}
        className="mt-24 inline-flex items-center gap-2 font-technical text-[10px] tracking-wider text-ink-muted"
      >
        <ArrowLeft className="size-3" strokeWidth={1.5} />
        BACK TO THE WORKS
      </Link>
    </article>
  );
}
