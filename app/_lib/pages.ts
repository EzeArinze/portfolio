// The publication's running order. Add a page here and the page-turn links
// and menu directions follow.
export const pages = [
  { href: "/", title: "Cover" },
  { href: "/about", title: "About the author" },
  { href: "/technical-index", title: "Technical index" },
  { href: "/contact", title: "Correspondence" },
] as const;

export function turnDirection(from: string, to: string) {
  const position = (href: string) =>
    pages.findIndex((page) => page.href === href);

  // "/#works" lives on the cover, so ignore the hash.
  return position(to.split("#")[0]) > position(from)
    ? "nav-forward"
    : "nav-back";
}
