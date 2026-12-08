import type { Chamado } from './dadosChamados'

export type DadosNovoChamado = Pick<
  Chamado,
  'titulo' | 'areaSolicitante' | 'prioridade'
>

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
  dados: DadosNovoChamado,
): Chamado {
  return {
    id: gerarProximoChamado(chamados),
    ...dados,
    status: 'aberto',
  }
}
