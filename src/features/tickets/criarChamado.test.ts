import { describe, expect, it } from 'vitest'
import { chamadosExemplo } from './chamadosExemplo'
import { criarChamado, type DadosChamado } from './criarChamado'

describe('criação de chamados', () => {
  it('abre o chamado com o próximo número e os dados informados', () => {
    const dadosChamado = {
      titulo: 'Acesso ao sistema de ponto',
      setorSolicitante: 'Recursos Humanos',
      prioridade: 'alta',
    } satisfies DadosChamado

    const chamadoCriado = criarChamado(
      [...chamadosExemplo].reverse(),
      dadosChamado,
    )

    expect(chamadoCriado).toEqual({
      id: 'HD | 1049',
      ...dadosChamado,
      reqId: null,
      status: 'aberto',
      concluidoPor: null,
      concluidoEm: null,
      comentarios: [],
      historico: [
        {
          id: expect.any(String),
          acao: 'criado',
          autor: 'solicitante',
          criadoEm: expect.any(String),
        },
      ],
    })
  })

  it('inicia a numeração em 1001 quando ainda não há chamados', () => {
    const chamadoCriado = criarChamado([], {
      titulo: 'Acesso ao sistema de ponto',
      setorSolicitante: 'Recursos Humanos',
      prioridade: 'alta',
    })

    expect(chamadoCriado.id).toBe('HD | 1001')
  })
})
