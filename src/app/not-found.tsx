import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound(): React.JSX.Element {
  return (
    <main className="px-gutter py-page mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center text-center">
      <p className="text-accent font-mono text-sm font-semibold">404</p>
      <h1 className="text-page-title mt-2 font-bold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-muted mt-3 text-sm">
        O endereço acessado não existe ou foi removido. Confira a URL ou volte
        para a lista de estudantes.
      </p>
      <Link
        href="/students"
        className="rounded-pill bg-accent text-surface focus-visible:outline-focus mt-6 px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Voltar para estudantes
      </Link>
    </main>
  );
}
