export default function StudentsLoading(): React.JSX.Element {
  return (
    <div role="status">
      <span className="sr-only">Carregando estudantes...</span>
      <div aria-hidden="true">
        <div className="bg-neutral-soft rounded-card mb-8 h-8 w-40 animate-pulse" />
        <ul className="gap-gutter grid sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, index) => (
            <li
              key={index}
              className="rounded-card border-border bg-surface p-card border"
            >
              <div className="bg-neutral-soft h-5 w-2/3 animate-pulse rounded-sm" />
              <div className="bg-neutral-soft mt-4 h-4 w-1/3 animate-pulse rounded-sm" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
