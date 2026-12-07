insert into turmas (id, nome, ano_letivo) values
  ('3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61', '1º Info', 2026),
  ('a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854', '1º Edif', 2026),
  ('c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20', '2º Quim', 2026);

insert into students (id, nome, registration, data_nascimento, status, turma_id, created_at, updated_at) values
  ('e4b1c7d2-3a5f-4c8e-9b21-6f0d8a7c3e15', 'Ana Clara Ribeiro Souza', '20260007', '2010-05-17T00:00:00Z', 'active', '3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61', '2026-01-26T09:00:00Z', '2026-01-26T09:00:00Z'),
  ('7a2f9e41-c6d8-4b3a-a5e7-1c9b0d4f6a28', 'Lucas Henrique Almeida', '20260002', '2011-02-08T00:00:00Z', 'active', '3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61', '2026-01-26T09:10:00Z', '2026-02-12T14:30:00Z'),
  ('1d8c5b37-9e2a-4f61-8c4d-b7a3e0f52d96', 'Maria Eduarda Ferreira Lima Costa', '20260011', '2010-09-30T00:00:00Z', 'active', '3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61', '2026-01-27T10:15:00Z', '2026-01-27T10:15:00Z'),
  ('b5e3a0f8-2d7c-4a19-b8e6-4c1f7d9a2e03', 'Gabriel Oliveira Martins', '20260014', '2010-07-22T00:00:00Z', 'inactive', '3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61', '2026-01-27T10:40:00Z', '2026-04-15T11:20:00Z'),
  ('f0c69d14-7b8e-4e25-9a3c-d2e8b5f1c740', 'Beatriz Carvalho Nunes', '20260004', '2010-11-03T00:00:00Z', 'active', '3f6c2a1e-8b4d-4e7a-9c15-2d7b8e4f0a61', '2026-02-02T08:45:00Z', '2026-02-02T08:45:00Z'),
  ('2b7d4e86-a1c3-4d5f-8e9b-0f6a3c2d7b51', 'Pedro Augusto Barbosa', '20260009', '2011-03-14T00:00:00Z', 'active', 'a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854', '2026-01-28T09:30:00Z', '2026-01-28T09:30:00Z'),
  ('8e1a6c53-4f9d-4b72-a0e8-3d5c7b1f9e64', 'Larissa Moreira Pinto', '20260001', '2011-01-25T00:00:00Z', 'active', 'a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854', '2026-01-28T09:45:00Z', '2026-02-20T16:00:00Z'),
  ('5c9f2b70-e3a6-4187-9d4b-a8f1e6c0d239', 'Davi Rocha Mendes', '20260012', '2010-08-19T00:00:00Z', 'transferred', 'a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854', '2026-01-29T13:00:00Z', '2026-05-11T10:05:00Z'),
  ('d6a83f25-0b4e-4c9d-b1f7-5e2a9c8d3f16', 'Sofia Gomes Teixeira', '20260006', '2010-04-06T00:00:00Z', 'active', 'a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854', '2026-02-03T10:15:00Z', '2026-02-03T10:15:00Z'),
  ('93e7b1c8-6d2f-4a05-8b3e-c4f0a7d1e582', 'Enzo Cardoso Araújo', '20260015', '2010-12-11T00:00:00Z', 'active', 'a9d47e02-5c3b-4f18-b6e2-71c0f9a3d854', '2026-02-04T11:00:00Z', '2026-02-04T11:00:00Z'),
  ('4f2d8a69-b7e1-4c36-9f5a-e0b3d6c2a874', 'Isabela Freitas Correia', '20260003', '2009-06-28T00:00:00Z', 'active', 'c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20', '2026-01-26T14:20:00Z', '2026-01-26T14:20:00Z'),
  ('c8b05e17-3a9d-4f42-a6c1-7d4e2f8b0a35', 'Matheus Vieira Lopes', '20260010', '2010-02-15T00:00:00Z', 'active', 'c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20', '2026-01-26T14:35:00Z', '2026-02-18T09:10:00Z'),
  ('6e4c1f92-d8b5-4a73-8f2e-1b9a5c7d3e40', 'Júlia Monteiro Dias', '20260005', '2009-10-09T00:00:00Z', 'inactive', 'c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20', '2026-01-30T08:30:00Z', '2026-06-08T15:45:00Z'),
  ('a1f7d3b4-5e0c-4b68-9c7a-f2d6e8b4c159', 'Rafael Cunha Batista', '20260013', '2009-04-02T00:00:00Z', 'transferred', 'c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20', '2026-02-05T10:00:00Z', '2026-04-27T13:30:00Z'),
  ('0d5b9e7a-c2f4-4e81-b3d9-6a1c8f0e5b27', 'Yasmin Duarte Nascimento', '20260008', '2010-01-20T00:00:00Z', 'active', 'c27e5b90-1f4a-4d63-8a7e-e5b13c6d9f20', '2026-02-06T09:50:00Z', '2026-02-06T09:50:00Z');
