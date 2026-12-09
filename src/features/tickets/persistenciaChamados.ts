import {
  prioridades,
  type Chamado,
  type PerfilDH,
  type Prioridade,
  type Status,
} from './chamado'
import { chamadosExemplo } from './chamadosExemplo'

const chaveChamados = 'deskhelp-chamados'

export class ErroAoSalvarChamados extends Error {
  constructor() {
    super('Não foi possível salvar os chamados no navegador.')
    this.name = 'ErroAoSalvarChamados'
  }
}

export function carregarChamados() {
  const dadosSalvos = localStorage.getItem(chaveChamados)

  if (dadosSalvos === null) {
    return chamadosExemplo
  }

  try {
    const dados: unknown = JSON.parse(dadosSalvos)

    if (!Array.isArray(dados)) {
      throw new Error()
    }

    return dados.map((item): Chamado => {
      if (!item || typeof item !== 'object') {
        throw new Error()
      }

      const chamado = item as Record<string, unknown>
      const areaReq =
        typeof chamado.areaReq === 'string'
          ? chamado.areaReq
          : chamado.areaSolicitante
      const reqId =
        typeof chamado.reqId === 'string'
          ? chamado.reqId
          : chamado.solicitanteId
      const quemConcluiu =
        typeof chamado.madeBy === 'string'
          ? chamado.madeBy
          : chamado.concluidoPor
      const madeBy =
        quemConcluiu === 'ti' ||
        quemConcluiu === 'suporte' ||
        quemConcluiu === 'SuporteTI'
          ? 'suporteTI'
          : quemConcluiu
      const status =
        chamado.status === 'resolvido' ? 'finalizado' : chamado.status

      if (
        typeof chamado.id !== 'string' ||
        typeof chamado.titulo !== 'string' ||
        typeof areaReq !== 'string' ||
        !prioridades.includes(chamado.prioridade as Prioridade) ||
        !['aberto', 'em-andamento', 'finalizado'].includes(status as Status)
      ) {
        throw new Error()
      }

      return {
        id: chamado.id,
        titulo: chamado.titulo,
        areaReq,
        reqId: typeof reqId === 'string' ? reqId : null,
        prioridade: chamado.prioridade as Prioridade,
        status: status as Status,
        madeBy:
          madeBy === 'solicitante' || madeBy === 'suporteTI'
            ? (madeBy as PerfilDH)
            : null,
      }
    })
  } catch {
    throw new Error('Não consegui abrir os chamados guardados neste navegador.')
  }
}

export function salvarChamados(chamados: readonly Chamado[]) {
  try {
    localStorage.setItem(chaveChamados, JSON.stringify(chamados))
  } catch {
    throw new ErroAoSalvarChamados()
  }
}
