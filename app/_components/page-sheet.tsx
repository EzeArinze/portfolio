import { ViewTransition } from "react";

// Every page is one "sheet". Put this in each page.tsx, not in the layout:
// layouts stay mounted between routes, so enter/exit would never run there.
export function PageSheet({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "sheet-on",
        "nav-back": "sheet-under",
        default: "none",
      }}
      exit={{
        "nav-forward": "sheet-under",
        "nav-back": "sheet-off",
        default: "none",
      }}
      default="none"
    >
      <main className="relative min-h-[calc(100svh-89px)] overflow-x-clip bg-paper px-6 sm:px-10 lg:px-16">
        {children}
      </main>
    </ViewTransition>
  );
}
