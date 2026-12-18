import type { AcaoHistorico, Atividade, Chamado, Comentario } from './chamado'
import type { DadosChamado } from './criarChamado'

function buscarChamado(chamados: readonly Chamado[], id: string): Chamado {
  const chamado = chamados.find((item) => item.id === id)

  if (!chamado) {
    throw new Error(`O chamado ${id} não existe.`)
  }

  return chamado
}

function registrarAtividade(
  acao: AcaoHistorico,
  autor: 'solicitante' | 'suporteTI',
  criadoEm = new Date().toISOString(),
): Atividade {
  return {
    id: crypto.randomUUID(),
    acao,
    autor,
    criadoEm,
  }
}

export function editarChamado(
  chamados: readonly Chamado[],
  id: string,
  dados: DadosChamado,
  autor: 'solicitante' | 'suporteTI',
): Chamado[] {
  const chamado = buscarChamado(chamados, id)

  if (chamado.status === 'finalizado') {
    throw new Error(`O chamado ${id} já foi encerrado.`)
  }

  return chamados.map((item) =>
    item.id === id
      ? {
          ...item,
          ...dados,
          historico: [...item.historico, registrarAtividade('editado', autor)],
        }
      : item,
  )
}

export function aceitarChamado(
  chamados: readonly Chamado[],
  id: string,
): Chamado[] {
  const chamado = buscarChamado(chamados, id)

  if (chamado.status === 'em-andamento') {
    throw new Error(`O chamado ${id} já está em andamento.`)
  }

  if (chamado.status === 'finalizado') {
    throw new Error(`O chamado ${id} já foi finalizado.`)
  }

  return chamados.map((item) =>
    item.id === id
      ? {
          ...item,
          status: 'em-andamento',
          historico: [
            ...item.historico,
            registrarAtividade('aceito', 'suporteTI'),
          ],
        }
      : item,
  )
}

export function concluirChamado(
  chamados: readonly Chamado[],
  id: string,
  quemConcluiu: 'solicitante' | 'suporteTI',
  nomeQuemConcluiu: string,
): Chamado[] {
  const chamado = buscarChamado(chamados, id)

  if (chamado.status === 'finalizado') {
    throw new Error(`O chamado ${id} já foi finalizado.`)
  }

  const concluidoEm = new Date().toISOString()

  return chamados.map((item) =>
    item.id === id
      ? {
          ...item,
          status: 'finalizado',
          concluidoPor: nomeQuemConcluiu,
          concluidoEm,
          historico: [
            ...item.historico,
            registrarAtividade('finalizado', quemConcluiu, concluidoEm),
          ],
        }
      : item,
  )
}

export function adicionarComentario(
  chamados: readonly Chamado[],
  id: string,
  texto: string,
  autor: 'solicitante' | 'suporteTI',
): Chamado[] {
  buscarChamado(chamados, id)
  const textoComentario = texto.trim()

  if (!textoComentario) {
    throw new Error('O comentário não pode ficar vazio.')
  }

  const criadoEm = new Date().toISOString()
  const comentario: Comentario = {
    id: crypto.randomUUID(),
    texto: textoComentario,
    autor,
    criadoEm,
  }

  return chamados.map((item) =>
    item.id === id
      ? {
          ...item,
          comentarios: [...item.comentarios, comentario],
          historico: [
            ...item.historico,
            registrarAtividade('comentado', autor, criadoEm),
          ],
        }
      : item,
  )
}

export function excluirChamado(
  chamados: readonly Chamado[],
  id: string,
): Chamado[] {
  buscarChamado(chamados, id)
  return chamados.filter((chamado) => chamado.id !== id)
}
