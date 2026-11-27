export type Uuid = string;

export type IsoDateTime = `${number}-${number}-${number}T${string}Z`;

export type Horario = `${number}:${number}`;

export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };

export type PerfilUsuario = "professor" | "coordenacao" | "estudante" | "responsavel";

export type StudentStatus = "active" | "inactive" | "transferred";

export type AttitudeScore = "destaque" | "neutro" | "a_desenvolver";

export type SegmentoEnsino = "fundamental_1" | "fundamental_2" | "ensino_medio" | "medio_tecnico";

export type FuncaoGestao = "coordenador_curso" | "nucleo_pedagogico" | "orientacao_educacional";

export type DiaSemana = "segunda" | "terca" | "quarta" | "quinta" | "sexta" | "sabado";

export type EscalaAutoavaliacao = "preciso_de_ajuda" | "as_vezes" | "quase_sempre" | "sempre";

export type TipoConversa = "contestacao" | "duvida" | "retorno_devolutiva";

export type MotivoContestacao = "nao_aconteceu_assim" | "faltou_contexto" | "quero_entender";

export type StatusConversa = "aberta" | "em_analise" | "respondida" | "encaminhada" | "resolvida";

export type TipoDecisao = "manter_registro" | "ajustar_para_neutro" | "remover_registro";

export type TipoCriterio = "queda_atitudinal" | "faltas" | "desempenho";

export type NivelAlerta = "atencao" | "prioritario";

export type TipoIntervencao = "conversa_estudante" | "contato_familia" | "orientacao_educacional" | "plano_em_sala" | "roda_de_conversa";

export type StatusIntervencao = "planejada" | "em_andamento" | "concluida";

export type TipoNotificacao = "nova_devolutiva" | "resposta_conversa" | "intervencao" | "autoavaliacao";

export type AcaoAuditoria = "criou" | "editou" | "anulou" | "visualizou" | "exportou" | "respondeu" | "decidiu" | "gerou_alerta";

export type Student = {
  id: Uuid;
  nome: string;
  registration: string;
  dataNascimento: IsoDateTime;
  status: StudentStatus;
  turmaId: Uuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

type UsuarioBase = {
  id: Uuid;
  nome: string;
  email: string;
  ativo: boolean;
  ultimoAcesso: IsoDateTime | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Professor = UsuarioBase & { perfil: "professor" };

export type Coordenador = UsuarioBase & { perfil: "coordenacao"; funcao: FuncaoGestao };

export type Responsavel = UsuarioBase & { perfil: "responsavel"; telefone: string | null };

export type UsuarioEstudante = UsuarioBase & { perfil: "estudante"; estudanteId: Uuid };

export type Usuario = Professor | Coordenador | Responsavel | UsuarioEstudante;

export type ResponsavelEstudante = {
  id: Uuid;
  responsavelId: Uuid;
  estudanteId: Uuid;
  createdAt: IsoDateTime;
};

export type Curso = {
  id: Uuid;
  nome: string;
  segmento: SegmentoEnsino;
  coordenadorId: Uuid | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Turma = {
  id: Uuid;
  nome: string;
  serie: string;
  anoLetivo: number;
  cursoId: Uuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Disciplina = {
  id: Uuid;
  nome: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Aula = {
  id: Uuid;
  professorId: Uuid;
  turmaId: Uuid;
  disciplinaId: Uuid;
  diaSemana: DiaSemana;
  horaInicio: Horario;
  horaFim: Horario;
  createdAt: IsoDateTime;
};

export type PeriodoLetivo = {
  id: Uuid;
  nome: string;
  numero: number;
  anoLetivo: number;
  dataInicio: IsoDateTime;
  dataFim: IsoDateTime;
  createdAt: IsoDateTime;
};

export type CategoriaAtitude = {
  id: Uuid;
  nome: string;
  descricao: string;
  competenciaBNCC: string | null;
  competenciaCASEL: string | null;
  ativa: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type IndicadorAtitude = {
  id: Uuid;
  categoriaId: Uuid;
  descricao: string;
  ativo: boolean;
  createdAt: IsoDateTime;
};

export type AvaliacaoAtitudinal = {
  id: Uuid;
  estudanteId: Uuid;
  professorId: Uuid;
  categoriaId: Uuid;
  indicadorId: Uuid | null;
  disciplinaId: Uuid | null;
  periodoId: Uuid;
  data: IsoDateTime;
  resultado: AttitudeScore;
  observacao: string | null;
  anuladaEm: IsoDateTime | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type Autoavaliacao = {
  id: Uuid;
  professorId: Uuid;
  turmaId: Uuid;
  periodoId: Uuid;
  disciplinaId: Uuid | null;
  prazo: IsoDateTime;
  createdAt: IsoDateTime;
};

export type PerguntaAutoavaliacao = {
  id: Uuid;
  autoavaliacaoId: Uuid;
  categoriaId: Uuid | null;
  enunciado: string;
  ordem: number;
};

export type RespostaAutoavaliacao = {
  id: Uuid;
  perguntaId: Uuid;
  estudanteId: Uuid;
  resposta: EscalaAutoavaliacao;
  comentario: string | null;
  respondidaEm: IsoDateTime;
};

export type Devolutiva = {
  id: Uuid;
  estudanteId: Uuid;
  professorId: Uuid;
  periodoId: Uuid;
  disciplinaId: Uuid | null;
  pontosFortes: string;
  paraDesenvolver: string;
  combinados: string | null;
  apoioDaFamilia: string | null;
  compartilhadaComResponsavel: boolean;
  enviadaEm: IsoDateTime;
  leituraConfirmadaEm: IsoDateTime | null;
  createdAt: IsoDateTime;
};

type AssuntoConversa = { avaliacaoId: Uuid; devolutivaId: null } | { avaliacaoId: null; devolutivaId: Uuid };

type TipoEMotivoConversa = { tipo: "contestacao"; motivo: MotivoContestacao } | { tipo: Exclude<TipoConversa, "contestacao">; motivo: null };

export type Conversa = {
  id: Uuid;
  abertaPorId: Uuid;
  status: StatusConversa;
  abertaEm: IsoDateTime;
  encerradaEm: IsoDateTime | null;
} & AssuntoConversa & TipoEMotivoConversa;

export type Mensagem = {
  id: Uuid;
  conversaId: Uuid;
  autorId: Uuid;
  texto: string;
  enviadaEm: IsoDateTime;
};

export type DecisaoMediacao = {
  id: Uuid;
  conversaId: Uuid;
  coordenadorId: Uuid;
  decisao: TipoDecisao;
  justificativa: string;
  decididaEm: IsoDateTime;
};

export type DesempenhoAcademico = {
  id: Uuid;
  estudanteId: Uuid;
  periodoId: Uuid;
  percentualFaltas: number;
  mediaGeral: number;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type CriterioAlerta = {
  id: Uuid;
  tipo: TipoCriterio;
  limite: number;
  janelaSemanas: number | null;
  ativo: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

export type AlertaPrecoce = {
  id: Uuid;
  estudanteId: Uuid;
  nivel: NivelAlerta;
  resolvido: boolean;
  geradoEm: IsoDateTime;
};

export type AlertaPrecoceCriterio = {
  id: Uuid;
  alertaId: Uuid;
  criterioId: Uuid;
  createdAt: IsoDateTime;
};

type AlvoIntervencao = { estudanteId: Uuid; turmaId: null } | { estudanteId: null; turmaId: Uuid };

export type Intervencao = {
  id: Uuid;
  conduzidaPorId: Uuid;
  alertaId: Uuid | null;
  tipo: TipoIntervencao;
  descricao: string;
  data: IsoDateTime;
  status: StatusIntervencao;
  proximoAcompanhamento: IsoDateTime | null;
  notificarFamilia: boolean;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
} & AlvoIntervencao;

export type IntervencaoEvidencia = {
  id: Uuid;
  intervencaoId: Uuid;
  avaliacaoId: Uuid;
  createdAt: IsoDateTime;
};

export type ConsentimentoLGPD = {
  id: Uuid;
  titularId: Uuid;
  autorizadoPorId: Uuid | null;
  versaoTermo: string;
  aceitoEm: IsoDateTime;
};

export type RegistroAuditoria = {
  id: Uuid;
  usuarioId: Uuid | null;
  acao: AcaoAuditoria;
  objeto: string;
  detalhe: string | null;
  ocorridoEm: IsoDateTime;
};

export type Notificacao = {
  id: Uuid;
  destinatarioId: Uuid;
  tipo: TipoNotificacao;
  titulo: string;
  mensagem: string;
  lida: boolean;
  createdAt: IsoDateTime;
};
