"use client";

import type { Student } from "@/types/domain";
import { StudentStatusBadge } from "./student-status-badge";

type StudentCardProps = {
  student: Student;
};

export function StudentCard({ student }: StudentCardProps): React.JSX.Element {
  return (
    <article
      aria-label={`Estudante ${student.nome}`}
      className="border-border border-l-primary rounded-xl border border-l-4 bg-white p-5 shadow-xs"
    >
      <header className="flex items-start justify-between gap-3">
        <h2 className="text-text text-lg font-bold">{student.nome}</h2>
        <StudentStatusBadge status={student.status} />
      </header>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        <dt className="text-gray-600">Matrícula</dt>
        <dd className="text-text font-mono">{student.registration}</dd>
      </dl>
    </article>
  );
}
