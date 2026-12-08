"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";
import type { Student } from "@/types/domain";
import StudentsLoading from "./loading";

type PageState =
  | { status: "loading" }
  | { status: "error"; error: unknown }
  | { status: "success"; students: Student[] };

export default function StudentsPage(): React.JSX.Element {
  const [state, setState] = useState<PageState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    listStudents()
      .then((students) => {
        if (!cancelled) setState({ status: "success", students });
      })
      .catch((error: unknown) => {
        if (!cancelled) setState({ status: "error", error });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === "loading") return <StudentsLoading />;
  if (state.status === "error") throw state.error;

  return (
    <>
      <h1 className="text-page-title mb-8 font-bold tracking-tight">
        Estudantes
      </h1>

      {state.students.length === 0 && (
        <p
          role="status"
          className="rounded-card border-border bg-surface p-card border text-sm"
        >
          Nenhum estudante cadastrado.
        </p>
      )}

      {state.students.length > 0 && (
        <ul
          aria-label="Lista de estudantes"
          className="gap-gutter grid sm:grid-cols-2"
        >
          {state.students.map((student) => (
            <li key={student.id}>
              <Link
                href={`/students/${student.id}`}
                aria-label={`Ver detalhes de ${student.nome}`}
                className="rounded-card focus-visible:outline-focus block transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <StudentCard student={student} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
