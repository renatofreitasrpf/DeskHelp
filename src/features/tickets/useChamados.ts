import { useRef, useState } from 'react'
import type { Chamado } from './dadosChamados'
import { criarChamado, type DadosNovoChamado } from './criarChamado'
import { carregarChamados, salvarChamados } from './persistenciaChamados'

export function useChamados() {
  const [chamados, setChamados] = useState<Chamado[]>(carregarChamados)
  const chamadosAtuais = useRef(chamados)

  function cadastrarChamado(dados: DadosNovoChamado) {
    const novoChamado = criarChamado(chamadosAtuais.current, dados)
    const chamadosAtualizados = [novoChamado, ...chamadosAtuais.current]

    salvarChamados(chamadosAtualizados)
    chamadosAtuais.current = chamadosAtualizados
    setChamados(chamadosAtualizados)
  }

  return { chamados, cadastrarChamado }
}
