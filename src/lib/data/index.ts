import type { Student, Uuid } from "@/types/domain";
import { MOCK_STUDENTS } from "./students";

const MIN_DELAY_MS = 500;
const MAX_DELAY_MS = 1000;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function randomDelay(): number {
  return (
    MIN_DELAY_MS + Math.floor(Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS + 1))
  );
}

// Lista todos os estudantes.
// Retorna uma cópia do array
export async function listStudents(): Promise<Student[]> {
  await delay(randomDelay());
  //throw new Error("falha simulada na conexão");
  return MOCK_STUDENTS.map((student) => ({ ...student }));
  //return [];
}

// Busca um estudante pelo id.
export async function getStudent(id: Uuid): Promise<Student | null> {
  await delay(randomDelay());
  const student = MOCK_STUDENTS.find((item) => item.id === id);
  return student ? { ...student } : null;
}
