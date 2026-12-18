export type Prioridade = 'baixa' | 'media' | 'alta' | 'urgente'
export type SetorSolicitante =
  'Administração' | 'Comercial' | 'Financeiro' | 'Recepção' | 'Recursos Humanos'
export type Setor = SetorSolicitante | 'TI'
export type AcaoHistorico =
  'criado' | 'editado' | 'aceito' | 'finalizado' | 'comentado'
export type Status = 'aberto' | 'em-andamento' | 'finalizado'

export interface Comentario {
  id: string
  texto: string
  autor: 'solicitante' | 'suporteTI'
  criadoEm: string
}

export interface Atividade {
  id: string
  acao: AcaoHistorico
  autor: 'solicitante' | 'suporteTI'
  criadoEm: string
}

export interface Chamado {
  id: string
  titulo: string
  setorSolicitante: SetorSolicitante
  reqId: string | null
  prioridade: Prioridade
  status: Status
  concluidoPor: string | null
  concluidoEm: string | null
  comentarios: Comentario[]
  historico: Atividade[]
}
