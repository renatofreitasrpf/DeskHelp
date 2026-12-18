import { useRef, useState } from 'react'
import type { Chamado } from './chamado'
import { criarChamado, type DadosChamado } from './criarChamado'
import { carregarChamados, salvarChamados } from './persistenciaChamados'
import {
  aceitarChamado as aceitarDaFila,
  adicionarComentario as comentarNaFila,
  concluirChamado as concluirNaFila,
  editarChamado as editarNaFila,
  excluirChamado as excluirDaFila,
} from './operacoesChamados'

export function useChamados() {
  const [chamados, setChamados] = useState<Chamado[]>(carregarChamados)
  // Mantém ações seguidas sincronizadas antes da próxima renderização.
  const chamadosAtuais = useRef(chamados)

  function salvarFila(fila: Chamado[]) {
    salvarChamados(fila)
    chamadosAtuais.current = fila
    setChamados(fila)
  }

  function cadastrarChamado(dados: DadosChamado, reqId: string | null = null) {
    const novoChamado = criarChamado(chamadosAtuais.current, dados, reqId)
    salvarFila([novoChamado, ...chamadosAtuais.current])
  }

  function editarChamado(
    id: string,
    dados: DadosChamado,
    autor: 'solicitante' | 'suporteTI' = 'suporteTI',
  ) {
    salvarFila(editarNaFila(chamadosAtuais.current, id, dados, autor))
  }

  function aceitarChamado(id: string) {
    salvarFila(aceitarDaFila(chamadosAtuais.current, id))
  }

  function concluirChamado(
    id: string,
    quemConcluiu: 'solicitante' | 'suporteTI',
    nomeQuemConcluiu: string,
  ) {
    salvarFila(
      concluirNaFila(
        chamadosAtuais.current,
        id,
        quemConcluiu,
        nomeQuemConcluiu,
      ),
    )
  }

  function adicionarComentario(
    id: string,
    texto: string,
    autor: 'solicitante' | 'suporteTI',
  ) {
    salvarFila(comentarNaFila(chamadosAtuais.current, id, texto, autor))
  }

  function excluirChamado(id: string) {
    salvarFila(excluirDaFila(chamadosAtuais.current, id))
  }

  return {
    chamados,
    cadastrarChamado,
    editarChamado,
    aceitarChamado,
    concluirChamado,
    adicionarComentario,
    excluirChamado,
  }
}
