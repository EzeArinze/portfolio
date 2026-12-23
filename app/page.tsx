import { Cover } from "./_components/cover";
import { PageTurner } from "./_components/page-turner";
import { PageSheet } from "./_components/page-sheet";
import { SelectedWorks } from "./_components/selected-work";

export default function Home() {
  return (
    <PageSheet>
      <Cover />
      <SelectedWorks />
      <PageTurner current="/" />
    </PageSheet>
  );
}
