import { io } from "next/cache";
import Link from "next/link";
import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";

export default async function StudentsPage(): Promise<React.JSX.Element> {
  await io();
  const students = await listStudents();

  return (
    <>
      <h1 className="text-page-title mb-8 font-bold tracking-tight">
        Estudantes
      </h1>

      {students.length === 0 && (
        <p
          role="status"
          className="rounded-card border-border bg-surface p-card border text-sm"
        >
          Nenhum estudante cadastrado.
        </p>
      )}

      {students.length > 0 && (
        <ul
          aria-label="Lista de estudantes"
          className="gap-gutter grid sm:grid-cols-2"
        >
          {students.map((student) => (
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
