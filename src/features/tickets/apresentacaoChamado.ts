import type { PrioridadeChamado, StatusChamado } from './dadosChamados'

export const rotulosPrioridade: Record<PrioridadeChamado, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
  urgente: 'Urgente',
}

export const ordemPrioridade: Record<PrioridadeChamado, number> = {
  urgente: 0,
  alta: 1,
  media: 2,
  baixa: 3,
}

export const classesPrioridade: Record<PrioridadeChamado, string> = {
  baixa: 'border-l-slate-300',
  media: 'border-l-blue-500',
  alta: 'border-l-amber-500',
  urgente: 'border-l-red-600',
}

export const rotulosStatus: Record<StatusChamado, string> = {
  aberto: 'Aberto',
  'em-andamento': 'Em andamento',
  resolvido: 'Resolvido',
}

export const classesPontoStatus: Record<StatusChamado, string> = {
  aberto: 'bg-blue-600',
  'em-andamento': 'bg-amber-500',
  resolvido: 'bg-emerald-600',
}
