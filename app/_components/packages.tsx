import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getLatestVersion } from "../_lib/npm";
import { packages } from "../_lib/packages";
import { CopyButton } from "./copy-button";

export async function Packages() {
  const versions = await Promise.all(
    packages.map((pkg) => getLatestVersion(pkg.name)),
  );

  return (
    <div className="mb-32">
      <p className="border-b border-ink pb-4 font-technical text-[10px] tracking-[0.18em] text-ink-muted">
        PUBLISHED PACKAGES
      </p>

      {packages.map((pkg, index) => (
        <article
          key={pkg.id}
          id={pkg.id}
          className="grid gap-8 border-b border-border py-12 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-4 font-technical text-[10px] tracking-wider text-ink-muted">
              PKG. {String(index + 1).padStart(2, "0")}
              {versions[index] && ` / v${versions[index]}`}
            </p>
            <h3 className="font-editorial text-5xl leading-none text-ink">
              {pkg.name}
            </h3>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink-muted">
              {pkg.summary}
            </p>

            <div className="mt-8 flex max-w-sm items-center justify-between gap-3">
              <code className="font-technical text-xs">{pkg.install}</code>
              <CopyButton value={pkg.install} />
            </div>

            <div className="mt-8 flex gap-6 font-technical text-[10px] tracking-wider">
              {pkg.caseStudy && (
                <Link
                  href={pkg.caseStudy}
                  transitionTypes={["nav-forward"]}
                  className="inline-flex items-center gap-1 underline underline-offset-4"
                >
                  CASE STUDY
                  <ArrowRight className="size-3" strokeWidth={1.5} />
                </Link>
              )}
              <a
                href={pkg.npm}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-4"
              >
                NPM
                <ArrowUpRight className="size-3" strokeWidth={1.5} />
              </a>
              <a
                href={pkg.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-4"
              >
                SOURCE
                <ArrowUpRight className="size-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <figure className="min-w-0 lg:col-span-7">
            <pre className="overflow-x-auto bg-paper-dark p-5 font-technical text-xs leading-6 sm:p-8">
              <code>{pkg.code}</code>
            </pre>
            <figcaption className="mt-3 font-technical text-[10px] text-ink-muted">
              Fig. {index + 1} — {pkg.caption}
            </figcaption>
          </figure>
        </article>
      ))}
    </div>
  );
}
