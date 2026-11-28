# Sistema de Avaliação Atitudinal

Sistema web para registrar e acompanhar a avaliação atitudinal de estudantes do Ensino Básico (Fundamental I e II, Ensino Médio e Médio Técnico).

**Escopo da equipe:** avaliação **formativa e não punitiva**.

- O professor registra observações rápidas por categoria de atitude, em três níveis: `destaque`, `neutro` e `a_desenvolver`. Não há notas nem rankings.
- Os registros alimentam:
  - devolutivas e autoavaliações;
  - um canal de contestação com mediação da coordenação;
  - um sistema de alerta precoce, que cruza a queda atitudinal com faltas e desempenho.
- Estudantes e responsáveis veem apenas os próprios dados, sob consentimento LGPD.

Este marco (**Modelo de Domínio e Interface Mock**) entrega o modelo completo do domínio e a primeira tela: a listagem de estudantes, alimentada por uma camada mock.

## Integrantes

| Nome                       | GitHub                                                                 |
| -------------------------- | ---------------------------------------------------------------------- |
| Estevão Ribeiro            | [@estevaorib](https://github.com/estevaorib)                           |
| Sarah Emanuelle Alves Lino | [@SarahEmanuelleAlvesLino](https://github.com/SarahEmanuelleAlvesLino) |
| Tainara Ribeiro            | [@tainararib](https://github.com/tainararib)                           |

## Como executar

Pré-requisitos:

- **Node.js 20.9 ou superior**
- **npm 10 ou superior** 

```bash
git clone https://github.com/estevaorib/avaliacao-atitudinal.git
cd avaliacao-atitudinal
npm install
npm run dev
```

Abra <http://localhost:3000/lab/students>.

Para verificar os tipos, rode `npx tsc --noEmit`. Se aparecer um erro sobre `LayoutProps` antes da primeira execução do `npm run dev`, rode `npx next typegen` uma vez.

## Arquivos produzidos

```
avaliacao-atitudinal/
├── public/
│   ├── uml.png                        # Diagrama de classes UML do domínio
│   └── der.png                        # Diagrama entidade-relacionamento (pé de galinha)
├── src/
│   ├── types/
│   │   └── domain.ts                  # Tipos TypeScript do domínio, espelhando o UML
│   ├── lib/data/
│   │   ├── students.ts                # Array readonly com 15 estudantes fictícios
│   │   └── index.ts                   # listStudents e getStudent com latência simulada
│   ├── components/students/
│   │   └── student-card.tsx           # Componente de apresentação de um Student
│   └── app/lab/students/
│       └── page.tsx                   # StudentsPage: carregamento, erro, vazio e sucesso
└── README.md                          # Este documento
```

## Artefatos e decisões de modelagem

### 1. Diagrama de classes (UML)

![Diagrama de classes UML](public/uml.png)

O modelo cobre os três grupos de perfis do enunciado:

- o professor, que registra observações;
- a coordenação e o núcleo pedagógico, que cuidam de alertas, intervenções e mediação;
- o estudante e o responsável, que cuidam da autoavaliação, consultam devolutivas e podem contestar.

Decisões principais:

- **`Student` não herda de `Usuario`.**
  - Estudantes do Fundamental I podem não ter conta. O registro escolar existe independentemente do acesso.
  - Quando o estudante tem conta, ela é um `Usuario` com `perfil = estudante`, e a associação é `0..1 — 0..1`.
  - `Professor`, `Coordenador` e `Responsavel` são especializações de `Usuario`, porque todos fazem login.
- **`Responsavel` 0..\* — 1..\* `Student`.** Um responsável acompanha ao menos um estudante. Um estudante pode ter vários responsáveis ou nenhum cadastrado, como no caso de um maior de idade.
- **A `AvaliacaoAtitudinal` é composta por `Student`.**
  - O registro não existe sem o estudante.
  - `CategoriaAtitude` é obrigatória (`1`).
  - `IndicadorAtitude` e `Disciplina` são opcionais (`0..1`). O professor precisa registrar em até 3 toques, e há observações que não pertencem a uma disciplina, como as feitas no intervalo ou em projetos.
- **`resultado: AttitudeScore`** usa três níveis descritivos, não uma nota numérica. Isso evita classificação punitiva.
- **`anuladaEm` é opcional.** Quando a mediação decide remover um registro, ele é anulado (exclusão lógica) e não apagado, para preservar a auditoria.
- **`Conversa` com `{xor}`.**
  - Uma conversa trata de uma avaliação **ou** de uma devolutiva, nunca das duas.
  - `motivo` só é obrigatório quando `tipo = contestacao`.
  - Uma conversa gera no máximo uma `DecisaoMediacao` (`0..1`).
- **O `AlertaPrecoce` atinge 1..\* `CriterioAlerta`.** O alerta só existe se ao menos um critério foi atingido, seja queda atitudinal, faltas ou desempenho. `DesempenhoAcademico` guarda faltas e média por período para esse cruzamento.
- **`Intervencao` com `{xor}`.**
  - O alvo é um estudante **ou** uma turma, como no caso de uma roda de conversa.
  - `alerta` é opcional, porque uma intervenção pode ser preventiva.
- **`ConsentimentoLGPD.autorizadoPor` é opcional.** Esse campo só é preenchido quando o titular é menor de 18 anos.
- **`RegistroAuditoria.usuario` é opcional.** Sem usuário, o registro corresponde a uma ação do sistema, como um alerta gerado automaticamente.

### 2. Diagrama entidade-relacionamento (ER)

![Diagrama entidade-relacionamento](public/der.png)

O ER foi derivado do UML para PostgreSQL e exportado pelo DBeaver em notação pé de galinha.

- **Herança:** `professores`, `coordenadores` e `responsaveis` usam como PK uma FK para `usuarios.id` (tabela por subclasse).
- **Associações N:N:** viram tabelas de ligação:
  - `responsaveis_estudantes`;
  - `alertas_precoces_criterios`, para os critérios atingidos;
  - `intervencoes_evidencias`, para as avaliações usadas como evidência.
- **Multiplicidade `0..1` do UML:** vira FK que aceita `NULL`. A multiplicidade `1` vira `NOT NULL`. `usuarios.estudante_id` também é `UNIQUE`, o que garante uma conta por estudante.
- **Composições:** usam `ON DELETE CASCADE`.
- **Enums:** viram `CHECK` com os mesmos valores dos tipos TypeScript.
- **Restrições `{xor}`:** viram `CHECK` com uma das duas FKs preenchida.
- **Chaves e datas:**
  - Todas as tabelas usam `id UUID` e `created_at TIMESTAMPTZ`.
  - As tabelas editáveis também têm `updated_at`.
  - Todas as datas usam `TIMESTAMPTZ`.
- **Diferença de notação:** o DBeaver desenha o lado "muitos" sempre como `1..n`. Onde o UML diz `0..*`, vale o UML.

O DBeaver não desenha restrições `UNIQUE` nem índices, por isso eles estão listados abaixo.

**Restrições `UNIQUE`**

| Tabela                    | Colunas                        | Motivo                                          |
| ------------------------- | ------------------------------ | ----------------------------------------------- |
| `students`                | `registration`                 | A matrícula é o identificador natural na escola |
| `usuarios`                | `email`                        | O e-mail é o login                              |
| `usuarios`                | `estudante_id`                 | Uma conta por estudante                         |
| `cursos`                  | `nome`                         | Evita curso duplicado                           |
| `disciplinas`             | `nome`                         | Evita disciplina duplicada                      |
| `categorias_atitude`      | `nome`                         | Evita categoria duplicada                       |
| `turmas`                  | `(curso_id, nome, ano_letivo)` | Não existem duas "1º A" no mesmo curso e ano    |
| `periodos_letivos`        | `(ano_letivo, numero)`         | Um único "1º bimestre" por ano                  |
| `perguntas_autoavaliacao` | `(autoavaliacao_id, ordem)`    | Duas perguntas não ocupam a mesma posição       |
| `respostas_autoavaliacao` | `(pergunta_id, estudante_id)`  | Uma resposta por pergunta e por estudante       |
| `decisoes_mediacao`       | `conversa_id`                  | Uma conversa tem no máximo uma decisão (`0..1`) |
| `desempenhos_academicos`  | `(estudante_id, periodo_id)`   | Um consolidado por estudante e período          |
| Tabelas de ligação        | Par de FKs                     | Impede que o mesmo par se repita                |

**Índices** (além dos criados automaticamente para PK e `UNIQUE`)

| Tabela                    | Colunas                                                                                                                                 | Consulta atendida                              |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `students`                | `turma_id`                                                                                                                              | Listar os estudantes de uma turma              |
| `avaliacoes_atitudinais`  | `(estudante_id, data)`                                                                                                                  | Histórico do estudante em ordem cronológica    |
| `avaliacoes_atitudinais`  | `professor_id`, `categoria_id`, `periodo_id`                                                                                            | Dashboards por professor, dimensão e período   |
| `devolutivas`             | `estudante_id`                                                                                                                          | Devolutivas do estudante                       |
| `alertas_precoces`        | `(estudante_id, resolvido)`                                                                                                             | Alertas em aberto de um estudante              |
| `intervencoes`            | `estudante_id`, `turma_id`, `status`                                                                                                    | Histórico e acompanhamento das intervenções    |
| `conversas`               | `avaliacao_id`, `devolutiva_id`, `status`                                                                                               | Contestações de um registro e fila de mediação |
| `mensagens`               | `(conversa_id, enviada_em)`                                                                                                             | Mensagens de uma conversa em ordem             |
| `notificacoes`            | `(destinatario_id, lida)`                                                                                                               | Notificações não lidas do usuário              |
| `aulas`                   | `professor_id`, `turma_id`                                                                                                              | Turmas de um professor                         |
| `responsaveis_estudantes` | `estudante_id`                                                                                                                          | Responsáveis de um estudante                   |
| `registros_auditoria`     | `ocorrido_em`, `usuario_id`                                                                                                             | Consulta da auditoria por data e por usuário   |
| Outras FKs consultadas    | `indicadores_atitude.categoria_id`, `autoavaliacoes.turma_id`, `respostas_autoavaliacao.estudante_id`, `consentimentos_lgpd.titular_id` | Buscas pela entidade relacionada               |

### 3. Tipos do domínio (`src/types/domain.ts`)

- **`type` e uniões de literais:** os tipos usam `type` no lugar de `interface`, e uniões de literais no lugar de `enum`. Por exemplo, `StudentStatus = "active" | "inactive" | "transferred"`. Os valores são os mesmos do `CHECK` no banco.
- **`IsoDateTime`:** é um template literal que exige o formato ISO 8601 com `Z`.
- **Campos opcionais:** usam `T | null`, e não `?`. Assim o campo sempre existe e reflete uma coluna que aceita `NULL`.
- **`Usuario`:** é uma união discriminada por `perfil`. O compilador sabe que só um `Coordenador` tem `funcao`.
- **Restrições `{xor}`:** as de `Conversa` e `Intervencao` são uniões que se combinam por interseção (`&`). Um objeto com as duas FKs preenchidas, ou com nenhuma, não compila.
- **`ActionResult<T>`:** padroniza o retorno das futuras Server Actions.

### 4. Camada mock (`src/lib/data/students.ts`)

- Há 15 estudantes fictícios em 3 turmas (1º A, 1º B e 2º A).
- O array é `readonly`, porque nunca deve ser mutado diretamente.
- Os três status (`active`, `inactive` e `transferred`) aparecem para exercitar o badge do card.
- Há um nome longo para testar quebra de linha.
- As matrículas estão fora de ordem.
- Todos os IDs são UUID válidos e todas as datas são ISO 8601 com `Z`.

### 5. Consultas (`src/lib/data/index.ts`)

- `listStudents()` e `getStudent(id)` são `async` e têm atraso aleatório entre 500 e 1000 ms, para que o estado de carregamento apareça de fato.
- Elas devolvem **cópias** dos objetos, nunca a referência do mock.
- `getStudent` retorna `null` quando não encontra o estudante.
- As assinaturas são as mesmas que serão usadas com o Supabase.

### 6. Componente `StudentCard`

- O componente só apresenta dados. Recebe um `Student` por `StudentCardProps` e não usa `useState`, `useEffect` nem busca de dados.
- Usa HTML semântico: `<article>`, `<header>` e `<dl>` para os pares matrícula e nascimento, e `<time>` para a data.
- Tem `aria-label` no `<article>` e no indicador de status.
- O status aparece em texto e em cor, para não depender só da cor.
- A data é formatada com `timeZone: "UTC"`, para que a data de nascimento não volte um dia no fuso do Brasil.

### 7. Página `StudentsPage` (`/lab/students`)

- O estado é uma união discriminada (`loading`, `error` e `success`). O estado "vazio" é derivado de `students.length === 0`, sem um estado separado.
- O carregamento e o vazio usam `role="status"`. O erro usa `role="alert"`, para leitores de tela.
- A flag `cancelled` no `useEffect` evita atualizar o estado depois que o componente é desmontado.

Para testar os outros estados, edite `listStudents` em `src/lib/data/index.ts`:

- **Erro:** descomente a linha `throw new Error(...)`.
- **Vazio:** troque o `return` pela linha `return [];`.

## Observações e limitações

- **Dados:** tudo é mock em memória e não há banco nem autenticação. A integração com o Supabase, as migrations a partir do ER e as políticas RLS ficam para as próximas etapas. As pastas em `supabase/` e `src/lib/` estão reservadas para isso.
- **Interface:** só a listagem de estudantes foi implementada. As demais telas do protótipo, como o registro rápido, os dashboards, a autoavaliação e a contestação, ainda não foram feitas.
- **Busca de dados:** a página busca os dados no cliente, com `useEffect`. Ela deve virar um Server Component quando a camada de dados real existir.
- **Mutações:** ainda não há criação, edição ou anulação de registros. Elas serão Server Actions que retornam `ActionResult<T>`.
- **Página inicial:** `/` ainda é a página padrão do Next.js. A tela deste marco está em `/lab/students`.
