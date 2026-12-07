create extension if not exists pgcrypto;

create table turmas (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 1 and 60),
  ano_letivo int not null check (ano_letivo between 2000 and 2100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table students (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 2 and 120),
  registration text not null unique,
  data_nascimento timestamptz not null,
  status text not null check (status in ('active', 'inactive', 'transferred')),
  turma_id uuid not null references turmas (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index students_turma_id_idx on students (turma_id);
