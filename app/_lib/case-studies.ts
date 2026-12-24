type Figure = { caption: string; code: string };

export type CaseStudySection = {
  heading: string;
  note?: string;
  paragraphs?: string[];
  figures?: Figure[];
  closing?: string;
};

export type CaseStudyContent = {
  slug: string;
  packageName: string;
  standfirst: string;
  description: string;
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudyContent[] = [
  {
    slug: "next-serverfn",
    packageName: "next-serverfn",
    standfirst:
      "Type-safe, validated server functions for Next.js, inspired by the server functions in TanStack Start.",
    description:
      "Why I built type-safe server functions with middleware for Next.js.",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "I liked the RPC way of writing actions: call a function, and it runs on the server. But Next.js had no built-in way to add middleware to an action.",
          "So I kept writing the same calls in each one, or reaching for a custom hook, and verifying the input by hand every time. I took inspiration from TanStack Start’s server functions and built the thing I wanted.",
        ],
      },
      {
        heading: "Write it once",
        note: "Middleware wraps the handler, and what it adds to ctx is typed.",
        paragraphs: [
          "A check is written once, then shared by every function built on it.",
        ],
        figures: [
          {
            caption: "An authentication middleware and the base functions.",
            code: `export const auth = createMiddleware(async ({ next }) => {
  const session = await getSession(await cookies());
  if (!session) redirect("/login");
  return next({ ctx: { user: { id: session.user.id } } });
});

export const fn = serverFn();
export const authedFn = fn.use(auth);`,
          },
          {
            caption: "The input is validated before the handler runs.",
            code: `export const createPost = authedFn
  .input(z.object({ title: z.string().min(3) }))
  .mutation(async ({ input, ctx }) => {
    const post = await db.post.create({
      data: { ...input, authorId: ctx.user.id },
    });
    updateTag("posts");
    redirect(\`/posts/\${post.id}\`);
  });`,
          },
        ],
      },
      {
        heading: "Familiar names",
        paragraphs: [
          "Reads use `.query()` and writes use `.mutation()`. I chose those names because developers are already used to them, so they shouldn’t confuse anyone picking up the library.",
        ],
      },
      {
        heading: "The hard call",
        note: "It is only for Next.js, so it leans on Next.js.",
        paragraphs: [
          "The difficult decision was whether to build a caching system of my own or use the one in Next.js. Since this library is only for Next.js, I used Next.js caching.",
        ],
      },
      {
        heading: "In hindsight",
        paragraphs: [
          "I have considered a different shape, where the kind of function is an argument:",
        ],
        figures: [
          {
            caption: "An idea, not part of the library.",
            code: `createServerFn("query").middleware().handler();
createServerFn("mutation").middleware().handler();`,
          },
        ],
        closing: "For now I don’t think it is better, or needed.",
      },
    ],
  },
  {
    slug: "react-uplink",
    packageName: "react-uplink",
    standfirst:
      "A React hook that tells you when the network is gone, and when it is there but getting you nowhere.",
    description:
      "Why I built a React hook that checks real network connectivity.",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "There was a time when my network kept disconnecting. It didn’t normally do that, so I failed to notice, and it caused me problems while I was developing an app.",
          "I needed something that would tell me when the network was disconnected, and also when it was connected but there was no service.",
        ],
      },
      {
        heading: "Connected is not online",
        note: "`navigator.onLine` can say yes while the router has no internet behind it.",
        paragraphs: [
          "The browser’s `navigator.onLine` only reports whether there is a network connection. To know more, the hook can ping an endpoint you control.",
        ],
        figures: [
          {
            caption: "Checking against your own health endpoint.",
            code: `const { isOnline, retry } = useOffline({
  pingUrl: "/api/health",
  pingInterval: 15000,
  failureThreshold: 2,
});`,
          },
        ],
        closing:
          "It waits for consecutive failures before reporting you offline, so one dropped request doesn’t make your interface flicker.",
      },
      {
        heading: "The hard part",
        paragraphs: [
          "The hardest part was getting a real health check endpoint working, instead of relying only on `navigator.onLine`.",
        ],
        figures: [
          {
            caption: "An endpoint only needs to answer.",
            code: `export default function handler(req, res) {
  res.status(204).end();
}`,
          },
        ],
      },
    ],
  },
];
