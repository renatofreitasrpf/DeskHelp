import { beforeEach, describe, expect, it } from 'vitest'
import { carregarChamados } from './persistenciaChamados'

describe('chamados salvos no navegador', () => {
  beforeEach(() => {
    localStorage.removeItem('deskhelp-chamados')
  })

  it('completa os dados de chamados guardados em versões anteriores', () => {
    localStorage.setItem(
      'deskhelp-chamados',
      JSON.stringify([
        {
          id: 'HD | 1041',
          titulo: 'Nao consigo entra na folha de pagamento',
          areaSolicitante: 'Recursos Humanos',
          solicitanteId: 'marina-lopes',
          areaResponsavel: 'Suporte de TI',
          prioridade: 'alta',
          status: 'resolvido',
          concluidoPor: 'ti',
        },
      ]),
    )

    expect(carregarChamados()[0]).toMatchObject({
      areaReq: 'Recursos Humanos',
      reqId: 'marina-lopes',
      status: 'finalizado',
      madeBy: 'suporteTI',
    })
    expect(carregarChamados()[0]).not.toHaveProperty('areaResponsavel')
  })

  it('avisa quando os dados guardados foram corrompidos', () => {
    localStorage.setItem('deskhelp-chamados', '{registro incompleto')

    expect(() => carregarChamados()).toThrow(
      'Não consegui abrir os chamados guardados neste navegador.',
    )
  })
})
