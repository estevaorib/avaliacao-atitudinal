import type { Student } from "@/types/domain";

// Turma "1º A" — 2026
export const TURMA_1A_ID = "3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61";

// Turma "1º B" — 2026
export const TURMA_1B_ID = "a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854";

// Turma "2º A" — 2026
export const TURMA_2A_ID = "c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20";

export const MOCK_STUDENTS: readonly Student[] = [
  // ---------- 1º A ----------
  {
    id: "e4b1c7d2-3a5f-4c8e-9b21-6f0d8a7c3e15",
    nome: "Ana Clara Ribeiro Souza",
    registration: "20260007",
    dataNascimento: "2010-05-17T00:00:00Z",
    status: "active",
    turmaId: TURMA_1A_ID,
    createdAt: "2026-01-26T09:00:00Z",
    updatedAt: "2026-01-26T09:00:00Z",
  },
  {
    id: "7a2f9e41-c6d8-4b3a-a5e7-1c9b0d4f6a28",
    nome: "Lucas Henrique Almeida",
    registration: "20260002",
    dataNascimento: "2011-02-08T00:00:00Z",
    status: "active",
    turmaId: TURMA_1A_ID,
    createdAt: "2026-01-26T09:10:00Z",
    updatedAt: "2026-02-12T14:30:00Z",
  },
  {
    id: "1d8c5b37-9e2a-4f61-8c4d-b7a3e0f52d96",
    nome: "Maria Eduarda Ferreira Lima Costa",
    registration: "20260011",
    dataNascimento: "2010-09-30T00:00:00Z",
    status: "active",
    turmaId: TURMA_1A_ID,
    createdAt: "2026-01-27T10:15:00Z",
    updatedAt: "2026-01-27T10:15:00Z",
  },
  {
    id: "b5e3a0f8-2d7c-4a19-b8e6-4c1f7d9a2e03",
    nome: "Gabriel Oliveira Martins",
    registration: "20260014",
    dataNascimento: "2010-07-22T00:00:00Z",
    status: "inactive",
    turmaId: TURMA_1A_ID,
    createdAt: "2026-01-27T10:40:00Z",
    updatedAt: "2026-04-15T11:20:00Z",
  },
  {
    id: "f0c69d14-7b8e-4e25-9a3c-d2e8b5f1c740",
    nome: "Beatriz Carvalho Nunes",
    registration: "20260004",
    dataNascimento: "2010-11-03T00:00:00Z",
    status: "active",
    turmaId: TURMA_1A_ID,
    createdAt: "2026-02-02T08:45:00Z",
    updatedAt: "2026-02-02T08:45:00Z",
  },

  // ---------- 1º B ----------
  {
    id: "2b7d4e86-a1c3-4d5f-8e9b-0f6a3c2d7b51",
    nome: "Pedro Augusto Barbosa",
    registration: "20260009",
    dataNascimento: "2011-03-14T00:00:00Z",
    status: "active",
    turmaId: TURMA_1B_ID,
    createdAt: "2026-01-28T09:30:00Z",
    updatedAt: "2026-01-28T09:30:00Z",
  },
  {
    id: "8e1a6c53-4f9d-4b72-a0e8-3d5c7b1f9e64",
    nome: "Larissa Moreira Pinto",
    registration: "20260001",
    dataNascimento: "2011-01-25T00:00:00Z",
    status: "active",
    turmaId: TURMA_1B_ID,
    createdAt: "2026-01-28T09:45:00Z",
    updatedAt: "2026-02-20T16:00:00Z",
  },
  {
    id: "5c9f2b70-e3a6-4187-9d4b-a8f1e6c0d239",
    nome: "Davi Rocha Mendes",
    registration: "20260012",
    dataNascimento: "2010-08-19T00:00:00Z",
    status: "transferred",
    turmaId: TURMA_1B_ID,
    createdAt: "2026-01-29T13:00:00Z",
    updatedAt: "2026-05-11T10:05:00Z",
  },
  {
    id: "d6a83f25-0b4e-4c9d-b1f7-5e2a9c8d3f16",
    nome: "Sofia Gomes Teixeira",
    registration: "20260006",
    dataNascimento: "2010-04-06T00:00:00Z",
    status: "active",
    turmaId: TURMA_1B_ID,
    createdAt: "2026-02-03T10:15:00Z",
    updatedAt: "2026-02-03T10:15:00Z",
  },
  {
    id: "93e7b1c8-6d2f-4a05-8b3e-c4f0a7d1e582",
    nome: "Enzo Cardoso Araújo",
    registration: "20260015",
    dataNascimento: "2010-12-11T00:00:00Z",
    status: "active",
    turmaId: TURMA_1B_ID,
    createdAt: "2026-02-04T11:00:00Z",
    updatedAt: "2026-02-04T11:00:00Z",
  },

  // ---------- 2º A ----------
  {
    id: "4f2d8a69-b7e1-4c36-9f5a-e0b3d6c2a874",
    nome: "Isabela Freitas Correia",
    registration: "20260003",
    dataNascimento: "2009-06-28T00:00:00Z",
    status: "active",
    turmaId: TURMA_2A_ID,
    createdAt: "2026-01-26T14:20:00Z",
    updatedAt: "2026-01-26T14:20:00Z",
  },
  {
    id: "c8b05e17-3a9d-4f42-a6c1-7d4e2f8b0a35",
    nome: "Matheus Vieira Lopes",
    registration: "20260010",
    dataNascimento: "2010-02-15T00:00:00Z",
    status: "active",
    turmaId: TURMA_2A_ID,
    createdAt: "2026-01-26T14:35:00Z",
    updatedAt: "2026-02-18T09:10:00Z",
  },
  {
    id: "6e4c1f92-d8b5-4a73-8f2e-1b9a5c7d3e40",
    nome: "Júlia Monteiro Dias",
    registration: "20260005",
    dataNascimento: "2009-10-09T00:00:00Z",
    status: "inactive",
    turmaId: TURMA_2A_ID,
    createdAt: "2026-01-30T08:30:00Z",
    updatedAt: "2026-06-08T15:45:00Z",
  },
  {
    id: "a1f7d3b4-5e0c-4b68-9c7a-f2d6e8b4c159",
    nome: "Rafael Cunha Batista",
    registration: "20260013",
    dataNascimento: "2009-04-02T00:00:00Z",
    status: "transferred",
    turmaId: TURMA_2A_ID,
    createdAt: "2026-02-05T10:00:00Z",
    updatedAt: "2026-04-27T13:30:00Z",
  },
  {
    id: "0d5b9e7a-c2f4-4e81-b3d9-6a1c8f0e5b27",
    nome: "Yasmin Duarte Nascimento",
    registration: "20260008",
    dataNascimento: "2010-01-20T00:00:00Z",
    status: "active",
    turmaId: TURMA_2A_ID,
    createdAt: "2026-02-06T09:50:00Z",
    updatedAt: "2026-02-06T09:50:00Z",
  },
];
