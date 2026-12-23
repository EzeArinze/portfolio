import { Cover } from "./-components/cover";
import { SelectedWorks } from "./-components/selected-work";
import { SiteHeader } from "./-components/site-header";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-6 sm:px-10 lg:px-16">
      <SiteHeader />
      <Cover />

      <SelectedWorks />
    </main>
  );
}
