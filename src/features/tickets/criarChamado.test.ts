import { describe, expect, it } from 'vitest'
import { chamadosExemplo } from './dadosChamados'
import { criarChamado, type DadosNovoChamado } from './criarChamado'

describe('criação de chamados', () => {
  it('abre o chamado com o próximo número e os dados informados', () => {
    const dadosNovoChamado = {
      titulo: 'Acesso ao sistema de ponto',
      areaSolicitante: 'Recursos Humanos',
      prioridade: 'alta',
    } satisfies DadosNovoChamado

    const chamadoCriado = criarChamado(
      [...chamadosExemplo].reverse(),
      dadosNovoChamado,
    )

    expect(chamadoCriado).toEqual({
      id: 'HD | 1049',
      ...dadosNovoChamado,
      status: 'aberto',
    })
  })

  it('inicia a numeração em 1001 quando ainda não há chamados', () => {
    const chamadoCriado = criarChamado([], {
      titulo: 'Acesso ao sistema de ponto',
      areaSolicitante: 'Recursos Humanos',
      prioridade: 'alta',
    })

    expect(chamadoCriado.id).toBe('HD | 1001')
  })
})
