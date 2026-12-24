export const packages = [
  {
    id: "next-serverfn",
    caseStudy: "/works/next-serverfn",
    name: "next-serverfn",
    summary:
      "Type-safe, validated server functions for Next.js. Pass a schema and write plain business logic.",
    install: "npm install next-serverfn",
    caption: "A validated mutation.",
    code: `export const createPost = authedFn
  .input(z.object({ title: z.string().min(3) }))
  .mutation(async ({ input, ctx }) => {
    const post = await db.post.create({
      data: { ...input, authorId: ctx.user.id },
    });
    updateTag("posts");
    redirect(\`/posts/\${post.id}\`);
  });`,
    npm: "https://npmx.dev/package/next-serverfn",
    source: "https://github.com/EzeArinze/next-serverfn",
  },
  {
    id: "react-uplink",
    caseStudy: "/works/react-uplink",
    name: "react-uplink",
    summary:
      "An SSR-safe React hook that checks whether your app can really reach the network, not just what navigator.onLine says.",
    install: "npm install react-uplink",
    caption: "Verifying against your own health endpoint.",
    code: `const { isOnline, retry } = useOffline({
  pingUrl: "/api/health",
  pingInterval: 15000,
  failureThreshold: 2,
});`,
    npm: "https://npmx.dev/package/react-uplink",
    source: "https://github.com/EzeArinze/react-uplink",
  },
];
