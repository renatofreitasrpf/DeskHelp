import type { Prioridade, Status } from './chamado'

export function setPrioridade(prioridade: Prioridade) {
  switch (prioridade) {
    case 'baixa':
      return { nome: 'Baixa', classe: 'prioridade-baixa' }
    case 'media':
      return { nome: 'Média', classe: 'prioridade-media' }
    case 'alta':
      return { nome: 'Alta', classe: 'prioridade-alta' }
    case 'urgente':
      return { nome: 'Urgente', classe: 'prioridade-urgente' }
  }
}

export function setStatus(status: Status) {
  switch (status) {
    case 'aberto':
      return { nome: 'Aberto', ponto: 'status-aberto' }
    case 'em-andamento':
      return { nome: 'Em andamento', ponto: 'status-em-andamento' }
    case 'finalizado':
      return { nome: 'Finalizado', ponto: 'status-finalizado' }
  }
}
