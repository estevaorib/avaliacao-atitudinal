export default function StudentNotFound(): React.JSX.Element {
  return (
    <div className="rounded-card border-border bg-surface p-card border">
      <h1 className="text-page-title font-bold tracking-tight">
        Estudante não encontrado
      </h1>
      <p className="text-muted mt-2 text-sm">
        Não existe estudante com esse identificador. O cadastro pode ter sido
        removido ou o endereço está incorreto.
      </p>
    </div>
  );
}
