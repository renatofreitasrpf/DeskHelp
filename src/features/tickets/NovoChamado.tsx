import { FormChamado } from './FormularioChamado'
import type { SetorSolicitante } from './chamado'
import type { DadosChamado } from './criarChamado'

interface NovoChamadoProps {
  reqId: string
  setor: SetorSolicitante
  aoCadastrar: (dados: DadosChamado, reqId: string) => void
}

export function NovoChamado({ reqId, setor, aoCadastrar }: NovoChamadoProps) {
  return (
    <FormChamado
      titulo="Novo chamado"
      descricao="Descreva o problema."
      textoBotao="Cadastrar chamado"
      rotaChamados="/solicitante/chamados"
      dadosIniciais={{
        titulo: '',
        setorSolicitante: setor,
        prioridade: 'media',
      }}
      setorFixo={setor}
      salvar={(dadosChamado) => aoCadastrar(dadosChamado, reqId)}
    />
  )
}
