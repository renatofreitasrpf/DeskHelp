import { describe, expect, it } from 'vitest'
import { chamadosExemplo } from './chamadosExemplo'
import {
  contarChamados,
  filtrarChamados,
  ordenarFilaRisco,
} from './regrasChamados'

describe('fila de chamados', () => {
  it('coloca o chamado urgente na frente', () => {
    const fila = ordenarFilaRisco(chamadosExemplo)

    expect(fila[0].prioridade).toBe('urgente')
  })

  it('procura Administração sem exigir o acento digitado', () => {
    const resultado = filtrarChamados(chamadosExemplo, {
      texto: 'administracao',
      status: '',
      prioridade: '',
    })

    expect(resultado).toHaveLength(1)
    expect(resultado[0].id).toBe('HD | 1048')
  })

  it('acha chamados pela área que abriu a solicitação', () => {
    const resultado = filtrarChamados(chamadosExemplo, {
      texto: 'financeiro',
      status: '',
      prioridade: '',
    })

    expect(resultado).toHaveLength(1)
    expect(resultado[0].id).toBe('HD | 1026')
  })

  it('separa quantos chamados estão abertos, em atendimento e finalizados', () => {
    expect(contarChamados(chamadosExemplo)).toEqual({
      aberto: 2,
      'em-andamento': 2,
      finalizado: 1,
    })
  })
})
