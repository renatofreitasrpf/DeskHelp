import {
  type SetorSolicitante,
  type AcaoHistorico,
  type Atividade,
  type Chamado,
  type Comentario,
  type Prioridade,
  type Status,
} from './chamado'
import { chamadosExemplo } from './chamadosExemplo'

const chaveChamados = 'chamados'

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

function ehPerfil(valor: unknown): valor is 'solicitante' | 'suporteTI' {
  return valor === 'solicitante' || valor === 'suporteTI'
}

function ehPrioridade(valor: unknown): valor is Prioridade {
  return (
    valor === 'baixa' ||
    valor === 'media' ||
    valor === 'alta' ||
    valor === 'urgente'
  )
}

function ehStatus(valor: unknown): valor is Status {
  return (
    valor === 'aberto' || valor === 'em-andamento' || valor === 'finalizado'
  )
}

function ehSetorSolicitante(valor: unknown): valor is SetorSolicitante {
  return (
    valor === 'Administração' ||
    valor === 'Comercial' ||
    valor === 'Financeiro' ||
    valor === 'Recepção' ||
    valor === 'Recursos Humanos'
  )
}

function ehAcaoHistorico(valor: unknown): valor is AcaoHistorico {
  return (
    valor === 'criado' ||
    valor === 'editado' ||
    valor === 'aceito' ||
    valor === 'finalizado' ||
    valor === 'comentado'
  )
}

function ehDataValida(valor: unknown): valor is string {
  return typeof valor === 'string' && !Number.isNaN(Date.parse(valor))
}

function carregarLista<T>(
  valor: unknown,
  carregarItem: (item: unknown) => T,
): T[] {
  if (valor === undefined) {
    return []
  }
  if (!Array.isArray(valor)) {
    throw new Error()
  }

  return valor.map(carregarItem)
}

function carregarComentario(valor: unknown): Comentario {
  if (!ehObjeto(valor)) {
    throw new Error()
  }

  const autor = normalizarPerfil(valor.autor)

  if (
    typeof valor.id !== 'string' ||
    typeof valor.texto !== 'string' ||
    autor === null ||
    !ehDataValida(valor.criadoEm)
  ) {
    throw new Error()
  }

  return {
    id: valor.id,
    texto: valor.texto,
    autor,
    criadoEm: valor.criadoEm,
  }
}

function carregarAtividade(valor: unknown): Atividade {
  if (!ehObjeto(valor)) {
    throw new Error()
  }

  const autor = normalizarPerfil(valor.autor)

  if (
    typeof valor.id !== 'string' ||
    !ehAcaoHistorico(valor.acao) ||
    autor === null ||
    !ehDataValida(valor.criadoEm)
  ) {
    throw new Error()
  }

  return {
    id: valor.id,
    acao: valor.acao,
    autor,
    criadoEm: valor.criadoEm,
  }
}

function normalizarPerfil(valor: unknown): 'solicitante' | 'suporteTI' | null {
  return ehPerfil(valor) ? valor : null
}

function carregarChamado(valor: unknown): Chamado {
  if (!ehObjeto(valor)) {
    throw new Error()
  }

  if (
    typeof valor.id !== 'string' ||
    typeof valor.titulo !== 'string' ||
    !ehSetorSolicitante(valor.setorSolicitante) ||
    !(typeof valor.reqId === 'string' || valor.reqId === null) ||
    !ehPrioridade(valor.prioridade) ||
    !ehStatus(valor.status) ||
    !(typeof valor.concluidoPor === 'string' || valor.concluidoPor === null) ||
    !(typeof valor.concluidoEm === 'string' || valor.concluidoEm === null)
  ) {
    throw new Error()
  }

  return {
    id: valor.id,
    titulo: valor.titulo,
    setorSolicitante: valor.setorSolicitante,
    reqId: valor.reqId,
    prioridade: valor.prioridade,
    status: valor.status,
    concluidoPor: valor.concluidoPor,
    concluidoEm: valor.concluidoEm,
    comentarios: carregarLista(valor.comentarios, carregarComentario),
    historico: carregarLista(valor.historico, carregarAtividade),
  }
}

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

    return dados.map(carregarChamado)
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
