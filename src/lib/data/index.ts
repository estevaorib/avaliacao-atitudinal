import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database.types";
import type { IsoDateTime, Student, StudentStatus, Uuid } from "@/types/domain";

const INVALID_UUID_CODE = "22P02";

function toIsoDateTime(value: string): IsoDateTime {
  return new Date(value).toISOString() as IsoDateTime;
}

function toStudent(row: Tables<"students">): Student {
  return {
    id: row.id,
    nome: row.nome,
    registration: row.registration,
    dataNascimento: toIsoDateTime(row.data_nascimento),
    status: row.status as StudentStatus,
    turmaId: row.turma_id,
    createdAt: toIsoDateTime(row.created_at),
    updatedAt: toIsoDateTime(row.updated_at),
  };
}

export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("nome");
  if (error) throw new Error(error.message);
  return data.map(toStudent);
}

export async function getStudent(id: Uuid): Promise<Student | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error?.code === INVALID_UUID_CODE) return null;
  if (error) throw new Error(error.message);
  return data ? toStudent(data) : null;
}
