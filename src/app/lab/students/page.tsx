"use client";

import { useEffect, useState } from "react";
import type { Student } from "@/types/domain";
import { listStudents } from "@/lib/data";
import { StudentCard } from "@/components/students/student-card";

// Estado da página: um único estado com os casos possíveis.
// "Vazio" não é guardado aqui: é derivado de students.length na renderização.
type PageState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; students: Student[] };

// Página de laboratório: lista de estudantes vinda da camada mock.
// No Capítulo 6, esta página vira Server Component e o useEffect desaparece.
export default function StudentsPage(): React.JSX.Element {
  const [state, setState] = useState<PageState>({ status: "loading" });

  // Busca os estudantes na montagem.
  useEffect(() => {
    let cancelled = false;

    async function load(): Promise<void> {
      try {
        const students = await listStudents();
        if (!cancelled) {
          setState({ status: "success", students });
        }
      } catch (error) {
        if (!cancelled) {
          setState({
            status: "error",
            message:
              error instanceof Error
                ? error.message
                : "Não foi possível carregar os estudantes.",
          });
        }
      }
    }

    load();

    // Limpeza: evita atualizar estado após o componente desmontar.
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-text mb-8 text-2xl font-bold tracking-tight">
        Estudantes
      </h1>

      {state.status === "loading" && (
        <p role="status" className="text-sm text-gray-600">
          Carregando estudantes...
        </p>
      )}

      {state.status === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800"
        >
          Erro ao carregar estudantes: {state.message}
        </p>
      )}

      {state.status === "success" && state.students.length === 0 && (
        <p
          role="status"
          className="border-border text-text rounded-xl border bg-white p-5 text-sm"
        >
          Nenhum estudante cadastrado.
        </p>
      )}

      {state.status === "success" && state.students.length > 0 && (
        <ul
          aria-label="Lista de estudantes"
          className="grid gap-4 sm:grid-cols-2"
        >
          {state.students.map((student) => (
            <li key={student.id}>
              <StudentCard student={student} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
