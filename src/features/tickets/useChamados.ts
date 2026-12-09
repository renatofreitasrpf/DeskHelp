import { useRef, useState } from 'react'
import type { Chamado, PerfilDH } from './chamado'
import { criarChamado, type DadosChamado } from './criarChamado'
import { carregarChamados, salvarChamados } from './persistenciaChamados'

export function useChamados() {
  const [chamados, setChamados] = useState<Chamado[]>(carregarChamados)
  const chamadosAtuais = useRef(chamados)

  function salvarFila(fila: Chamado[]) {
    salvarChamados(fila)
    chamadosAtuais.current = fila
    setChamados(fila)
  }

  function buscarChamado(id: string) {
    const chamado = chamadosAtuais.current.find((item) => item.id === id)

    if (!chamado) {
      throw new Error(`O chamado ${id} não está na fila.`)
    }

    return chamado
  }

  function cadastrarChamado(dados: DadosChamado, reqId: string | null = null) {
    const chamado = criarChamado(chamadosAtuais.current, dados, reqId)
    salvarFila([chamado, ...chamadosAtuais.current])
  }

  function editarChamado(id: string, dados: DadosChamado) {
    const chamado = buscarChamado(id)
    if (chamado.status === 'finalizado') {
      throw new Error(
        `O chamado ${id} já foi concluído e não pode ser editado.`,
      )
    }

    salvarFila(
      chamadosAtuais.current.map((item) =>
        item.id === id ? { ...item, ...dados } : item,
      ),
    )
  }

  function aceitarChamado(id: string) {
    const chamado = buscarChamado(id)
    if (chamado.status !== 'aberto') {
      throw new Error(`O chamado ${id} não está aberto.`)
    }

    salvarFila(
      chamadosAtuais.current.map((item) =>
        item.id === id ? { ...item, status: 'em-andamento' } : item,
      ),
    )
  }

  function concluirChamado(id: string, quemConcluiu: PerfilDH) {
    const chamado = buscarChamado(id)
    if (chamado.status === 'finalizado') {
      throw new Error(`O chamado ${id} já foi finalizado.`)
    }

    salvarFila(
      chamadosAtuais.current.map((item) =>
        item.id === id
          ? { ...item, status: 'finalizado', madeBy: quemConcluiu }
          : item,
      ),
    )
  }

  return {
    chamados,
    cadastrarChamado,
    editarChamado,
    aceitarChamado,
    concluirChamado,
  }
}
