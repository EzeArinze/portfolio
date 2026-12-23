import type { Metadata } from "next";

import { Folio } from "../_components/folio";
import { PageSheet } from "../_components/page-sheet";

export const metadata: Metadata = {
  title: "About the Author — Eze Arinze",
};

const paragraphs = [
  "I’m Eze Arinze, a software engineer based in Lagos, Nigeria. I design and build for the web, and I care about both halves of that: how something feels to use, and how it holds together underneath.",
  // TODO: invented stand-in. Replace with how you really got started before publishing.
  "I got started out of curiosity. I wanted to know what happened after you clicked a button, so I began building small things, breaking them, and reading until I understood why. The habit stayed with me: each project usually begins with a question I can’t yet answer.",
  "I like knowing how things work beneath the surface. A button that schedules a post looks simple, but behind it are background jobs, a post that moves from one state to the next, and other platforms that have to be dealt with. That hidden part is where much of my curiosity goes.",
  "Lately I’ve been learning Go by building LinkVault, a URL shortener. It is a small idea with plenty to teach: handling requests, choosing the right status code, tracking visits, and deciding how data should be shaped.",
  "This archive is where I keep that work. Much of it is still in progress, and I would rather show what I learned along the way than pretend everything arrived complete.",
];

export default function AboutPage() {
  return (
    <PageSheet>
      <div className="mx-auto max-w-360 pb-24">
        <Folio section="About the author" page="02" />

        <h1 className="pt-20 font-editorial text-7xl leading-[0.9] tracking-tight text-ink sm:text-9xl">
          About the
          <br />
          author.
        </h1>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-base leading-8 text-ink lg:col-span-6 lg:col-start-4">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="self-start border-t border-ink pt-4 text-xs leading-6 text-ink-muted lg:col-span-2 lg:col-start-11">
            Why paper? I didn’t want a portfolio that looked like everyone
            else’s. and a minimal, text-based design felt like the right way to
            show my work without getting in the way.
          </aside>
        </div>
      </div>
    </PageSheet>
  );
}
