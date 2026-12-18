import { Link } from 'react-router-dom'
import type { Chamado, Status } from '../tickets/chamado'
import { setPrioridade, setStatus } from '../tickets/apresentacaoChamado'
import { contarChamados, ordenarFilaRisco } from '../tickets/regrasChamados'

const resumoStatus: { status: Status; legenda: string }[] = [
  { status: 'aberto', legenda: 'abertos' },
  { status: 'em-andamento', legenda: 'em andamento' },
  { status: 'finalizado', legenda: 'finalizados' },
]

interface DashboardProps {
  chamados: Chamado[]
}

export function Dashboard({ chamados }: DashboardProps) {
  const chamadosOrdenados = ordenarFilaRisco(chamados)
  const totalPorStatus = contarChamados(chamados)

  return (
    <div className="mx-auto max-w-5xl">
      <section aria-labelledby="queue-title">
        <header className="border-b border-[var(--cor-borda)] pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deskhelp-600">
            Central de suporte
          </p>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2
              id="queue-title"
              className="text-2xl font-semibold tracking-tight"
            >
              Fila de atendimento
            </h2>
            <p className="text-sm text-[var(--cor-texto-secundario)]">
              {chamados.length} chamados registrados
            </p>
          </div>
          <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
            Chamados organizados pela prioridade de atendimento.
          </p>
          <Link
            to="/ti/chamados"
            className="mt-4 inline-flex rounded-md border border-[var(--cor-borda)] px-4 py-2 text-sm font-medium hover:bg-[var(--cor-hover)]"
          >
            Abrir fila de chamados
          </Link>
        </header>

        <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[var(--cor-borda)] py-4 text-sm">
          {resumoStatus.map(({ status, legenda }) => {
            const quantidade = totalPorStatus[status]

            return (
              <p key={status} className="text-[var(--cor-texto-secundario)]">
                <span className="font-semibold text-[var(--cor-texto)]">
                  {quantidade}
                </span>{' '}
                {legenda}
              </p>
            )
          })}
        </div>

        <ol
          aria-label="Chamados da fila"
          className="divide-y divide-[var(--cor-borda)]"
        >
          {chamadosOrdenados.map((chamado) => {
            const estiloPrioridade = setPrioridade(chamado.prioridade)
            const estiloStatus = setStatus(chamado.status)

            return (
              <li
                key={chamado.id}
                className={`grid gap-3 border-l-2 py-5 pl-4 sm:pl-5 md:grid-cols-[minmax(0,1fr)_7rem_9rem] md:items-center ${estiloPrioridade.classe}`}
              >
                <div className="min-w-0">
                  <div className="mb-1 text-xs text-[var(--cor-texto-secundario)]">
                    <span>{chamado.id}</span>
                  </div>
                  <h3 className="font-medium leading-6">{chamado.titulo}</h3>
                  <p className="mt-1 text-sm text-[var(--cor-texto-secundario)]">
                    Solicitante: {chamado.setorSolicitante}
                  </p>
                </div>

                <p className="text-sm font-medium">{estiloPrioridade.nome}</p>

                <p className="flex items-center gap-2 text-sm text-[var(--cor-texto-secundario)]">
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full ${estiloStatus.ponto}`}
                  />
                  {estiloStatus.nome}
                </p>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
