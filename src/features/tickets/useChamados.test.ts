import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useChamados } from './useChamados'

describe('fila da equipe de atendimento', () => {
  beforeEach(() => {
    localStorage.removeItem('deskhelp-chamados')
  })

  it('gera números diferentes para chamados cadastrados em sequência', () => {
    const { result } = renderHook(() => useChamados())

    act(() => {
      result.current.cadastrarChamado({
        titulo: 'Acesso ao sistema de ponto',
        areaReq: 'Recursos Humanos',
        prioridade: 'alta',
      })
      result.current.cadastrarChamado({
        titulo: 'Impressora sem conexão',
        areaReq: 'Administração',
        prioridade: 'media',
      })
    })

    expect(result.current.chamados.slice(0, 2)).toMatchObject([
      { id: 'HD | 1050', titulo: 'Impressora sem conexão' },
      { id: 'HD | 1049', titulo: 'Acesso ao sistema de ponto' },
    ])

    const chamadosSalvos = JSON.parse(
      localStorage.getItem('deskhelp-chamados') ?? '[]',
    )
    expect(chamadosSalvos).toEqual(result.current.chamados)
  })
})
