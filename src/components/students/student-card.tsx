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
  active: "bg-[#e3f1e4] text-text",
  inactive: "bg-gray-100 text-text",
  transferred: "bg-secondary text-text",
};


const STATUS_DOT_CLASS: Record<StudentStatus, string> = {
  active: "bg-green-600",
  inactive: "bg-gray-500",
  transferred: "bg-accent",
};


function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}


export function StudentCard({ student }: StudentCardProps): React.JSX.Element {
  const statusLabel = STATUS_LABEL[student.status];

  return (
    <article
      aria-label={`Estudante ${student.nome}`}
      className="border-border border-l-primary rounded-xl border border-l-4 bg-white p-5 shadow-xs"
    >
      <header className="flex items-start justify-between gap-3">
        <h2 className="text-text text-lg font-bold">{student.nome}</h2>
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

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        <dt className="text-gray-600">Matrícula</dt>
        <dd className="text-text font-mono">{student.registration}</dd>

        <dt className="text-gray-600">Nascimento</dt>
        <dd className="text-text">
          <time dateTime={student.dataNascimento}>
            {formatDate(student.dataNascimento)}
          </time>
        </dd>
      </dl>
    </article>
  );
}
