export default function StudentLoading(): React.JSX.Element {
  return (
    <div role="status">
      <span className="sr-only">Carregando estudante...</span>
      <div
        aria-hidden="true"
        className="rounded-card border-border bg-surface p-card border"
      >
        <div className="bg-neutral-soft h-8 w-2/3 animate-pulse rounded-sm" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="bg-neutral-soft h-11 animate-pulse rounded-sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
