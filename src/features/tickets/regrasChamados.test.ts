import { describe, expect, it } from 'vitest'
import { chamadosExemplo } from './dadosChamados'
import {
  contarChamados,
  filtrarChamados,
  ordenarFilaRisco,
} from './regrasChamados'

describe('regras da fila de chamados', () => {
  it('prioriza chamados urgentes antes dos demais', () => {
    const fila = ordenarFilaRisco(chamadosExemplo)

    expect(fila[0].prioridade).toBe('urgente')
  })

  it('aceita busca sem considerar acentos', () => {
    const resultado = filtrarChamados(chamadosExemplo, {
      texto: 'administracao',
      status: '',
      prioridade: '',
    })

    expect(resultado).toHaveLength(1)
    expect(resultado[0].id).toBe('HD | 1048')
  })

  it('contabiliza chamados de cada etapa do atendimento', () => {
    expect(contarChamados(chamadosExemplo)).toEqual({
      aberto: 2,
      'em-andamento': 2,
      resolvido: 1,
    })
  })
})
