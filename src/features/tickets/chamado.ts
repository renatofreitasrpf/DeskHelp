export const prioridades = ['baixa', 'media', 'alta', 'urgente'] as const

export type Prioridade = (typeof prioridades)[number]
export type Status = 'aberto' | 'em-andamento' | 'finalizado'
export type PerfilDH = 'solicitante' | 'suporteTI'

export const areasReq = [
  'Administração',
  'Comercial',
  'Financeiro',
  'Recepção',
  'Recursos Humanos',
] as const

export interface Chamado {
  id: string
  titulo: string
  areaReq: string
  reqId: string | null
  prioridade: Prioridade
  status: Status
  madeBy: PerfilDH | null
}
