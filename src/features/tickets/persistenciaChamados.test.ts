import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { chamadosExemplo } from './chamadosExemplo'
import {
  carregarChamados,
  ErroAoSalvarChamados,
  salvarChamados,
} from './persistenciaChamados'

const chaveChamados = 'chamados'

describe('armazena e restaura chamados', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('caso: não há chamados salvos', () => {
    expect(carregarChamados()).toBe(chamadosExemplo)
  })

  it('rejeita chamado de uma área que não existe', () => {
    localStorage.setItem(
      chaveChamados,
      JSON.stringify([
        {
          id: 'HD | 1041',
          titulo: 'Acesso',
          setorSolicitante: 'Suporte de TI',
          prioridade: 'alta',
          status: 'aberto',
        },
      ]),
    )

    expect(() => carregarChamados()).toThrow(
      'Não consegui abrir os chamados guardados neste navegador.',
    )
  })

  it('avisa que os dados salvos estão quebrados', () => {
    localStorage.setItem(chaveChamados, '{registro incompleto')

    expect(() => carregarChamados()).toThrow(
      'Não consegui abrir os chamados guardados neste navegador.',
    )
  })

  it('mantém os dados iguais depois de salvar e carregar', () => {
    salvarChamados(chamadosExemplo)

    expect(carregarChamados()).toEqual(chamadosExemplo)
  })

  it('avisa quando o navegador não permite gravar', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw new Error('Armazenamento indisponível')
    })

    expect(() => salvarChamados(chamadosExemplo)).toThrow(ErroAoSalvarChamados)
  })
})
