type FolioProps = {
  section: string;
  page: string;
};

// The running head of a printed page: section on the left, page number on the right.
export function Folio({ section, page }: FolioProps) {
  return (
    <div className="flex justify-between border-b border-border py-4 font-technical text-[10px] uppercase tracking-[0.18em] text-ink-muted">
      <span>{section}</span>
      <span>p. {page}</span>
    </div>
  );
}
