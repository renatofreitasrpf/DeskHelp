import type { Chamado, Prioridade, Status } from './chamado'

const ordemDaFila: Prioridade[] = ['urgente', 'alta', 'media', 'baixa']

export interface FiltrosChamados {
  texto: string
  status: Status | ''
  prioridade: Prioridade | ''
}

export function textoRefatorado(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
}

export function ordenarFilaRisco(chamados: readonly Chamado[]): Chamado[] {
  return [...chamados].sort(
    (first, second) =>
      ordemDaFila.indexOf(first.prioridade) -
      ordemDaFila.indexOf(second.prioridade),
  )
}

export function filtrarChamados(
  chamados: readonly Chamado[],
  filtros: FiltrosChamados,
): Chamado[] {
  const textoBusca = textoRefatorado(filtros.texto.trim())

  return chamados.filter((chamado) => {
    const conteudoPesquisavel = textoRefatorado(
      [chamado.id, chamado.titulo, chamado.setorSolicitante].join(' '),
    )

    return (
      conteudoPesquisavel.includes(textoBusca) &&
      (!filtros.status || chamado.status === filtros.status) &&
      (!filtros.prioridade || chamado.prioridade === filtros.prioridade)
    )
  })
}

export function contarChamados(
  chamados: readonly Chamado[],
): Record<Status, number> {
  return chamados.reduce(
    (total, chamado) => {
      total[chamado.status] += 1
      return total
    },
    { aberto: 0, 'em-andamento': 0, finalizado: 0 },
  )
}
