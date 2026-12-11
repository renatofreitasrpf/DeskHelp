import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { AcaoHistorico, Atividade, Chamado, Comentario } from './chamado'
import { setPrioridade, setStatus } from './apresentacaoChamado'
import { ErroAoSalvarChamados } from './persistenciaChamados'

interface DetalheChamadoProps {
  chamados: Chamado[]
  perfil: 'solicitante' | 'suporteTI'
  aoComentar: (
    id: string,
    texto: string,
    autor: 'solicitante' | 'suporteTI',
  ) => void
}

const rotulosAcao: Record<AcaoHistorico, string> = {
  criado: 'Chamado criado',
  editado: 'Chamado editado',
  aceito: 'Chamado aceito pela equipe de TI',
  finalizado: 'Chamado concluído',
  comentado: 'Comentário adicionado',
}

const formatadorData = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function formatarData(data: string) {
  return formatadorData.format(new Date(data))
}

function autorLegivel(autor: 'solicitante' | 'suporteTI') {
  return autor === 'suporteTI' ? 'Equipe de TI' : 'Solicitante'
}

function ItemComentario({ comentario }: { comentario: Comentario }) {
  return (
    <li className="rounded-lg border border-[var(--cor-borda)] p-4">
      <p className="whitespace-pre-wrap text-sm">{comentario.texto}</p>
      <p className="mt-2 text-xs text-[var(--cor-texto-secundario)]">
        {autorLegivel(comentario.autor)} ·{' '}
        <time dateTime={comentario.criadoEm}>
          {formatarData(comentario.criadoEm)}
        </time>
      </p>
    </li>
  )
}

function ItemHistorico({ atividade }: { atividade: Atividade }) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[1.32rem] top-1.5 size-2 rounded-full bg-deskhelp-600"
      />
      <p className="text-sm font-medium">{rotulosAcao[atividade.acao]}</p>
      <p className="mt-1 text-xs text-[var(--cor-texto-secundario)]">
        {autorLegivel(atividade.autor)} ·{' '}
        <time dateTime={atividade.criadoEm}>
          {formatarData(atividade.criadoEm)}
        </time>
      </p>
    </li>
  )
}

export function DetalheChamado({
  chamados,
  perfil,
  aoComentar,
}: DetalheChamadoProps) {
  const { id } = useParams()
  const chamado = chamados.find((item) => item.id === id)
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')
  const rotaChamados =
    perfil === 'suporteTI' ? '/ti/chamados' : '/solicitante/chamados'

  if (!chamado) {
    return (
      <section className="mx-auto max-w-2xl">
        <h2 className="text-xl font-semibold">Chamado não encontrado</h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          Esse chamado não está disponível para este usuário.
        </p>
        <Link
          to={rotaChamados}
          className="mt-5 inline-flex botao-principal hover:brightness-90"
        >
          Voltar para chamados
        </Link>
      </section>
    )
  }

  const chamadoSelecionado = chamado
  const status = setStatus(chamado.status)
  const prioridade = setPrioridade(chamado.prioridade)

  function enviarComentario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (!texto.trim()) {
      setErro('Escreva um comentário antes de enviar.')
      return
    }

    try {
      aoComentar(chamadoSelecionado.id, texto, perfil)
      setTexto('')
      setErro('')
    } catch (falha) {
      if (!(falha instanceof ErroAoSalvarChamados)) {
        throw falha
      }
      setErro('Não foi possível salvar o comentário. Tente novamente.')
    }
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to={rotaChamados}
        className="text-sm font-medium text-deskhelp-600 underline underline-offset-4"
      >
        Voltar para chamados
      </Link>

      <header className="mt-5 border-b border-[var(--cor-borda)] pb-5">
        <p className="text-sm text-[var(--cor-texto-secundario)]">
          {chamado.id}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          {chamado.titulo}
        </h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          Área solicitante: {chamado.setorSolicitante}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full border border-[var(--cor-borda)] px-3 py-1">
            Prioridade: {prioridade.nome}
          </span>
          <span className="rounded-full border border-[var(--cor-borda)] px-3 py-1">
            Status: {status.nome}
          </span>
        </div>
      </header>

      <section
        aria-labelledby="comentarios-titulo"
        className="border-b border-[var(--cor-borda)] py-6"
      >
        <h3 id="comentarios-titulo" className="text-lg font-semibold">
          Comentários ({chamado.comentarios.length})
        </h3>
        {chamado.comentarios.length > 0 ? (
          <ol className="mt-4 space-y-4">
            {chamado.comentarios.map((comentario) => (
              <ItemComentario key={comentario.id} comentario={comentario} />
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm text-[var(--cor-texto-secundario)]">
            Ainda não há comentários.
          </p>
        )}

        <form onSubmit={enviarComentario} className="mt-5 grid gap-3">
          <label htmlFor="novo-comentario" className="text-sm font-medium">
            Adicionar comentário
          </label>
          <textarea
            id="novo-comentario"
            value={texto}
            onChange={(evento) => {
              setTexto(evento.currentTarget.value)
              if (erro) {
                setErro('')
              }
            }}
            rows={3}
            maxLength={2000}
            required
            aria-describedby={erro ? 'erro-comentario' : undefined}
            className="campo-form min-h-24 resize-y p-3 dark:bg-[var(--cor-bg-escuro)]"
          />
          {erro && (
            <p
              id="erro-comentario"
              role="alert"
              className="text-sm text-red-600"
            >
              {erro}
            </p>
          )}
          <button
            type="submit"
            className="w-fit botao-principal hover:brightness-90"
          >
            Enviar comentário
          </button>
        </form>
      </section>

      <section aria-labelledby="historico-titulo" className="py-6">
        <h3 id="historico-titulo" className="text-lg font-semibold">
          Histórico de atividades
        </h3>
        {chamado.historico.length > 0 ? (
          <ol className="mt-4 space-y-4 border-l border-[var(--cor-borda)] pl-4">
            {[...chamado.historico].reverse().map((atividade) => (
              <ItemHistorico key={atividade.id} atividade={atividade} />
            ))}
          </ol>
        ) : (
          <p className="mt-3 text-sm text-[var(--cor-texto-secundario)]">
            Nenhuma atividade registrada.
          </p>
        )}
      </section>
    </article>
  )
}
