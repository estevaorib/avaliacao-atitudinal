import { notFound } from "next/navigation";
import { StudentStatusBadge } from "@/components/students/student-status-badge";
import { getStudent } from "@/lib/data";
import type { IsoDateTime } from "@/types/domain";

type StudentPageProps = { params: Promise<{ studentId: string }> };

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "UTC",
});

function formatDate(value: IsoDateTime): string {
  return dateFormat.format(new Date(value));
}

export default async function StudentPage({
  params,
}: StudentPageProps): Promise<React.JSX.Element> {
  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  const fields = [
    { label: "Nome", value: student.nome },
    {
      label: "Matrícula",
      value: <span className="font-mono">{student.registration}</span>,
    },
    { label: "Status", value: <StudentStatusBadge status={student.status} /> },
    { label: "Data de nascimento", value: formatDate(student.dataNascimento) },
    {
      label: "Turma",
      value: <span className="font-mono break-all">{student.turmaId}</span>,
    },
    { label: "Cadastrado em", value: formatDate(student.createdAt) },
    { label: "Atualizado em", value: formatDate(student.updatedAt) },
  ];

  return (
    <article
      aria-labelledby="student-name"
      className="rounded-card border-border bg-surface p-card border"
    >
      <h1
        id="student-name"
        className="text-page-title font-bold tracking-tight"
      >
        {student.nome}
      </h1>
      <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {fields.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-muted text-sm">{label}</dt>
            <dd className="text-text mt-1">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
