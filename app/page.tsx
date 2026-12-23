import { Cover } from "./_components/cover";
import { SelectedWorks } from "./_components/selected-work";
import { SiteHeader } from "./_components/site-header";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 sm:px-10 lg:px-16">
      <SiteHeader />
      <Cover />

      <SelectedWorks />
    </main>
  );
}
