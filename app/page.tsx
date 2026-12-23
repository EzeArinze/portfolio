import { Cover } from "./_components/cover";
import { PageSheet } from "./_components/page-sheet";
import { SelectedWorks } from "./_components/selected-work";

export default function Home() {
  return (
    <PageSheet>
      <Cover />
      <SelectedWorks />
    </PageSheet>
  );
}
