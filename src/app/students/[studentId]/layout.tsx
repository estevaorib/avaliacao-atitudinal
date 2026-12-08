import Link from "next/link";

export default function StudentLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <nav aria-label="Navegação do estudante" className="mb-6">
        <Link
          href="/students"
          className="text-muted hover:text-text focus-visible:outline-focus inline-flex items-center gap-1 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span aria-hidden="true">←</span> Voltar para estudantes
        </Link>
      </nav>
      {children}
    </>
  );
}
