import { FormChamado } from './FormularioChamado'
import type { DadosChamado } from './criarChamado'

interface NovoChamadoProps {
  reqId: string
  aoCadastrar: (dados: DadosChamado, reqId: string) => void
}

export function NovoChamado({ reqId, aoCadastrar }: NovoChamadoProps) {
  return (
    <FormChamado
      titulo="Novo chamado"
      descricao="Informe os dados para iniciar o atendimento."
      textoBotao="Cadastrar chamado"
      rotaChamados="/solicitante/chamados"
      dadosIniciais={{
        titulo: '',
        areaReq: '',
        prioridade: 'media',
      }}
      salvar={(dadosChamado) => aoCadastrar(dadosChamado, reqId)}
    />
  )
}
