import { ArrowUpRight } from "lucide-react";
import { Packages } from "./packages";

const projects = [
  {
    number: "001",
    name: "LinkVault",
    category: "URL SHORTENING SYSTEM",
    description:
      "A lightweight URL shortening service exploring backend fundamentals, HTTP, data structures and clean API design.",
    technologies: ["Go", "HTTP", "JSON"],
    status: "LEARNING PROJECT",
    id: "linkvault",
  },
  {
    number: "002",
    name: "Social Publishing",
    category: "SCHEDULING & DISTRIBUTION",
    description:
      "A social publishing platform exploring scheduled workflows, platform integrations and reliable background processing.",
    technologies: ["React", "Drizzle", "Trigger.dev"],
    status: "IN DEVELOPMENT",
    id: "social-publishing",
  },
];

function LinkVaultPreview() {
  return (
    <div className="relative flex min-h-80 flex-col justify-between gap-6 overflow-hidden bg-paper-dark p-5 sm:aspect-16/10 sm:min-h-0 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-editorial text-2xl text-ink">LV.</span>
        <span className="font-technical text-[9px] tracking-widest text-ink-muted">
          LINK MANAGEMENT / 001
        </span>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <p className="mb-4 font-technical text-[9px] tracking-widest text-ink-muted">
          YOUR SHORTENED LINK
        </p>

        <div className="flex items-center justify-between border border-border bg-paper p-4">
          <span className="font-technical text-xs text-ink">
            lv.to/go123
          </span>
          <ArrowUpRight className="size-4 text-ink-muted" strokeWidth={1.5} />
        </div>

        <p className="mt-3 text-center font-editorial text-2xl text-ink-muted">
          Less URL. More simplicity.
        </p>
      </div>

      <div className="flex justify-between font-technical text-[9px] tracking-widest text-ink-muted">
        <span>BACKEND ENGINEERING</span>
        <span>GO / HTTP</span>
      </div>
    </div>
  );
}

function SocialPublishingPreview() {
  return (
    <div className="relative flex min-h-80 flex-col gap-4 overflow-hidden bg-paper-dark p-5 sm:aspect-16/10 sm:min-h-0 sm:gap-0 sm:p-8">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="font-editorial text-2xl text-ink">studio.</span>
        <span className="font-technical text-[9px] text-ink-muted">
          CONTENT WORKSPACE
        </span>
      </div>

      <div className="grid flex-1 grid-cols-[0.8fr_2fr] gap-4 pt-5">
        <div className="border-r border-border pr-3">
          <p className="mb-4 font-technical text-[9px] text-ink-muted">
            WORKSPACE
          </p>
          {["Overview", "Calendar", "Posts"].map((item, i) => (
            <div
              key={item}
              className={`mb-3 text-[10px] ${
                i === 1 ? "text-ink" : "text-ink-muted"
              }`}
            >
              {item}
            </div>
          ))}
        </div>

        <div>
          <p className="font-technical text-[9px] tracking-widest text-ink-muted">
            SCHEDULED CONTENT
          </p>

          <div className="mt-4 space-y-3">
            {[
              ["MON", "Product announcement"],
              ["WED", "Behind the scenes"],
              ["FRI", "Weekly update"],
            ].map(([day, title]) => (
              <div
                key={day}
                className="flex items-center gap-3 border-b border-border pb-3"
              >
                <span className="font-technical text-[9px] text-ink-muted">
                  {day}
                </span>
                <span className="text-[10px] text-ink-muted">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between font-technical text-[9px] tracking-widest text-ink-muted">
        <span>WORKFLOW ENGINEERING</span>
        <span>002 / 2026</span>
      </div>
    </div>
  );
}

export function SelectedWorks() {
  return (
    <section
      id="works"
      className="mx-auto max-w-360 border-t border-border px-0 py-24 sm:py-32"
    >
      {/* SECTION INTRODUCTION */}
      <div className="mb-20 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="mb-8 font-technical text-[10px] tracking-[0.18em] text-ink-muted">
            CHAPTER 01 / SELECTED WORKS
          </p>

          <h2 className="max-w-3xl font-editorial text-6xl leading-[0.95] tracking-tight text-ink sm:text-8xl">
            Things I've built,
            <br />
            and things I've learned.
          </h2>
        </div>

        <div className="flex items-end lg:col-span-4 lg:pb-2">
          <p className="max-w-xs text-sm leading-7 text-ink-muted">
            A collection of software, systems and experiments. Each one
            represents a problem explored and an idea brought to life.
          </p>
        </div>
      </div>

      <Packages />

      <p className="mb-12 border-b border-ink pb-4 font-technical text-[10px] tracking-[0.18em] text-ink-muted">
        APPLICATIONS & STUDIES
      </p>

      {/* PROJECT ENTRIES */}
      <div className="space-y-24 sm:space-y-32">
        {projects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className="group grid gap-8 lg:grid-cols-12"
          >
            {/* PROJECT INFORMATION */}
            <div className="flex flex-col lg:col-span-4">
              <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
                <span className="font-technical text-xs text-ink-light">
                  NO. {project.number}
                </span>

                <span className="font-technical text-[9px] tracking-wider text-ink-muted">
                  {project.status}
                </span>
              </div>

              <p className="mb-4 font-technical text-[9px] tracking-[0.16em] text-ink-muted">
                {project.category}
              </p>

              <h3 className="font-editorial text-5xl leading-none text-ink sm:text-6xl">
                {project.name}
              </h3>

              <p className="mt-6 max-w-sm text-sm leading-7 text-ink-muted">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="border border-border px-3 py-2 font-technical text-[9px] text-ink-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-10">
                <span className="inline-flex items-center gap-3 font-technical text-[10px] tracking-wider text-ink-muted transition-transform duration-300 group-hover:translate-x-1">
                  PROJECT DETAILS
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                </span>
              </div>
            </div>

            {/* PROJECT PREVIEW */}
            <div className="overflow-hidden lg:col-span-8">
              <div className="transition-transform duration-700 ease-out group-hover:scale-[1.01]">
                {index === 0 ? (
                  <LinkVaultPreview />
                ) : (
                  <SocialPublishingPreview />
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
