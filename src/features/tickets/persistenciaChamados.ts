import { z } from 'zod'
import {
  chamadosExemplo,
  prioridadesChamado,
  type Chamado,
} from './dadosChamados'

const CHAVE_CHAMADOS = 'deskhelp-chamados'

export class ErroPersistenciaChamados extends Error {
  constructor() {
    super('Não foi possível salvar os chamados no navegador.')
    this.name = 'ErroPersistenciaChamados'
  }
}

const esquemaChamado = z.object({
  id: z.string(),
  titulo: z.string(),
  areaSolicitante: z.string(),
  prioridade: z.enum(prioridadesChamado),
  status: z.enum(['aberto', 'em-andamento', 'resolvido']),
})

const esquemaChamados = z.array(esquemaChamado)

export function carregarChamados() {
  const dadosSalvos = localStorage.getItem(CHAVE_CHAMADOS)

  if (dadosSalvos === null) {
    return chamadosExemplo
  }

  let chamadosDesconhecidos: unknown

  try {
    chamadosDesconhecidos = JSON.parse(dadosSalvos)
  } catch {
    throw new Error(
      'Os chamados salvos no navegador estão inválidos. Limpe os dados locais para continuar.',
    )
  }

  const resultado = esquemaChamados.safeParse(chamadosDesconhecidos)

  if (!resultado.success) {
    throw new Error(
      'Os chamados salvos no navegador estão inválidos. Limpe os dados locais para continuar.',
    )
  }

  return resultado.data
}

export function salvarChamados(chamados: readonly Chamado[]) {
  const dadosSerializados = JSON.stringify(chamados)

  try {
    localStorage.setItem(CHAVE_CHAMADOS, dadosSerializados)
  } catch {
    throw new ErroPersistenciaChamados()
  }
}
