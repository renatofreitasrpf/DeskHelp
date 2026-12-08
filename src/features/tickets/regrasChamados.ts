import type {
  Chamado,
  PrioridadeChamado,
  StatusChamado,
} from './dadosChamados'
import { ordemPrioridade } from './apresentacaoChamado'

export interface FiltrosChamados {
  texto: string
  status: StatusChamado | ''
  prioridade: PrioridadeChamado | ''
}

export function textoRefatorado(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
}

export function ordenarFilaRisco(
  chamados: readonly Chamado[],
): Chamado[] {
  return [...chamados].sort((first, second) => {
    const diferencaPrioridade =
      ordemPrioridade[first.prioridade] -
      ordemPrioridade[second.prioridade]

    return diferencaPrioridade
  })
}

export function filtrarChamados(
  chamados: readonly Chamado[],
  filtros: FiltrosChamados,
): Chamado[] {
  const textoBusca = textoRefatorado(filtros.texto.trim())

  return chamados.filter((chamado) => {
    const conteudoPesquisavel = textoRefatorado(
      [
        chamado.id,
        chamado.titulo,
        chamado.areaSolicitante,
      ].join(' '),
    )

    return (
      conteudoPesquisavel.includes(textoBusca) &&
      (!filtros.status || chamado.status === filtros.status) &&
      (!filtros.prioridade ||
        chamado.prioridade === filtros.prioridade)
    )
  })
}

export function contarChamados(
  chamados: readonly Chamado[],
): Record<StatusChamado, number> {
  return chamados.reduce(
    (total, chamado) => {
      total[chamado.status] += 1
      return total
    },
    { aberto: 0, 'em-andamento': 0, resolvido: 0 },
  )
}
