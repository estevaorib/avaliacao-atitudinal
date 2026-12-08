"use client";

import { useEffect } from "react";

type StudentsErrorProps = { error: unknown; retry: () => void };

export default function StudentsError({
  error,
  retry,
}: StudentsErrorProps): React.JSX.Element {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const message = error instanceof Error ? error.message : "Erro desconhecido.";

  return (
    <div
      role="alert"
      className="rounded-card border-danger-border bg-danger-soft p-card border"
    >
      <h2 className="text-danger font-semibold">
        Não foi possível carregar os dados
      </h2>
      <p className="text-danger mt-1 text-sm">{message}</p>
      <button
        type="button"
        onClick={retry}
        className="rounded-pill bg-accent text-surface focus-visible:outline-focus mt-4 px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Tentar novamente
      </button>
    </div>
  );
}
