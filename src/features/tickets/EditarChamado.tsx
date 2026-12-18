import { Link, useParams } from 'react-router-dom'
import type { Chamado } from './chamado'
import { FormChamado } from './FormularioChamado'
import type { DadosChamado } from './criarChamado'

interface EditarChamadoProps {
  chamados: Chamado[]
  aoEditar: (id: string, dados: DadosChamado) => void
}

export function EditarChamado({ chamados, aoEditar }: EditarChamadoProps) {
  const { id } = useParams()
  const chamado = chamados.find((item) => item.id === id)

  if (!chamado || chamado.status === 'finalizado') {
    const titulo = chamado ? 'Chamado finalizado' : 'Chamado não encontrado'
    const mensagem = chamado
      ? 'Chamados finalizados não podem mais ser editados.'
      : 'Esse chamado não está mais disponível para edição.'

    return (
      <section className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold">{titulo}</h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          {mensagem}
        </p>
        <Link
          to="/ti/chamados"
          className="mt-5 inline-flex botao-principal hover:brightness-90"
        >
          Voltar para chamados
        </Link>
      </section>
    )
  }

  return (
    <FormChamado
      titulo="Editar chamado"
      descricao={`Edite os dados do chamado ${chamado.id}.`}
      textoBotao="Salvar alterações"
      rotaChamados="/ti/chamados"
      dadosIniciais={{
        titulo: chamado.titulo,
        setorSolicitante: chamado.setorSolicitante,
        prioridade: chamado.prioridade,
      }}
      salvar={(dados) => aoEditar(chamado.id, dados)}
    />
  )
}
