import type { Atividade, Chamado } from './chamado'

export type DadosChamado = Pick<
  Chamado,
  'titulo' | 'setorSolicitante' | 'prioridade'
>

function proximoNumero(chamados: readonly Chamado[]) {
  let maior = 1000

  for (const chamado of chamados) {
    const partes = chamado.id.split(' | ')
    if (partes[0] === 'HD') {
      const numero = Number(partes[1])
      if (Number.isSafeInteger(numero) && numero > maior) {
        maior = numero
      }
    }
  }

  return maior + 1
}

function registrarAtividade(criadoEm: string): Atividade {
  return {
    id: crypto.randomUUID(),
    acao: 'criado',
    autor: 'solicitante',
    criadoEm,
  }
}

export function criarChamado(
  chamados: readonly Chamado[],
  dados: DadosChamado,
  reqId: string | null = null,
): Chamado {
  const criadoEm = new Date().toISOString()

  return {
    id: `HD | ${proximoNumero(chamados)}`,
    ...dados,
    reqId,
    status: 'aberto',
    concluidoPor: null,
    concluidoEm: null,
    comentarios: [],
    historico: [registrarAtividade(criadoEm)],
  }
}
