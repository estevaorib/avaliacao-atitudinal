"use client";

import type { Student, StudentStatus } from "@/types/domain";


type StudentCardProps = {
  student: Student;
};


const STATUS_LABEL: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};


const STATUS_BADGE_CLASS: Record<StudentStatus, string> = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-200 text-gray-700",
  transferred: "bg-amber-100 text-amber-800",
};


const STATUS_DOT_CLASS: Record<StudentStatus, string> = {
  active: "bg-green-600",
  inactive: "bg-gray-500",
  transferred: "bg-amber-600",
};


function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}


export function StudentCard({ student }: StudentCardProps): React.JSX.Element {
  const statusLabel = STATUS_LABEL[student.status];

  return (
    <article
      aria-label={`Estudante ${student.nome}`}
      className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <header className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-900">{student.nome}</h2>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE_CLASS[student.status]}`}
        >
          <span
            role="img"
            aria-label={`Indicador de status: ${statusLabel}`}
            className={`h-2 w-2 rounded-full ${STATUS_DOT_CLASS[student.status]}`}
          />
          {statusLabel}
        </span>
      </header>

      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-gray-500">Matrícula</dt>
        <dd className="font-mono text-gray-900">{student.registration}</dd>

        <dt className="text-gray-500">Nascimento</dt>
        <dd className="text-gray-900">
          <time dateTime={student.dataNascimento}>
            {formatDate(student.dataNascimento)}
          </time>
        </dd>
      </dl>
    </article>
  );
}
