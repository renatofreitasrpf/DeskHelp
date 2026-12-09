import type { Chamado } from './chamado'

export type DadosChamado = Pick<Chamado, 'titulo' | 'areaReq' | 'prioridade'>

function gerarProximoChamado(chamados: readonly Chamado[]) {
  let maior = 1000

  for (const chamado of chamados) {
    const [sigla, numero] = chamado.id.split(' | ')

    if (sigla !== 'HD' || !numero || !/^\d+$/.test(numero)) {
      continue
    }

    const numeroId = Number(numero)
    if (Number.isSafeInteger(numeroId) && numeroId > maior) {
      maior = numeroId
    }
  }

  return `HD | ${maior + 1}`
}

export function criarChamado(
  chamados: readonly Chamado[],
  dados: DadosChamado,
  reqId: string | null = null,
): Chamado {
  return {
    id: gerarProximoChamado(chamados),
    ...dados,
    reqId,
    status: 'aberto',
    madeBy: null,
  }
}
