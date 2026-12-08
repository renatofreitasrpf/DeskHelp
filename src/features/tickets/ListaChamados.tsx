import { useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Chamado, PrioridadeChamado, StatusChamado } from './dadosChamados'
import {
  classesPontoStatus,
  classesPrioridade,
  rotulosPrioridade,
  rotulosStatus,
} from './apresentacaoChamado'
import { filtrarChamados } from './regrasChamados'

interface ListaChamadosProps {
  chamados: Chamado[]
}

export function ListaChamados({ chamados }: ListaChamadosProps) {
  const [busca, setBusca] = useState('')
  const [status, setStatus] = useState<StatusChamado | ''>('')
  const [prioridade, setPrioridade] = useState<PrioridadeChamado | ''>('')
  const chamadosFiltrados = filtrarChamados(chamados, {
    texto: busca,
    status,
    prioridade,
  })

  function limparFiltros() {
    setBusca('')
    setStatus('')
    setPrioridade('')
  }

  return (
    <section aria-labelledby="tickets-title" className="mx-auto max-w-5xl">
      <header className="border-b border-[var(--cor-borda)] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deskhelp-600">
          Central de suporte
        </p>
        <h2
          id="tickets-title"
          className="mt-2 text-2xl font-semibold tracking-tight"
        >
          Lista de chamados
        </h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          Pesquise pelo número, assunto ou área solicitante.
        </p>
        <Link
          to="/chamados/novo"
          className="mt-4 inline-flex rounded-md bg-deskhelp-600 px-4 py-2 text-sm font-medium text-white hover:brightness-90"
        >
          Novo chamado
        </Link>
      </header>

      <div className="grid gap-3 border-b border-[var(--cor-borda)] py-5 sm:grid-cols-[minmax(0,1fr)_12rem_12rem]">
        <label className="grid gap-1">
          <span className="text-xs font-medium text-[var(--cor-texto-secundario)]">
            Buscar chamados
          </span>
          <span className="flex h-10 items-center gap-2 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] dark:bg-[var(--cor-bg-escuro)] px-3 text-[var(--cor-texto-secundario)]">
            <Search aria-hidden="true" size={16} />
            <input
              type="search"
              value={busca}
              onChange={(event) => setBusca(event.currentTarget.value)}
              placeholder="Número, assunto ou área"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--cor-texto)] outline-none placeholder:text-[var(--cor-texto-secundario)]"
            />
          </span>
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-[var(--cor-texto-secundario)]">
            Filtrar por status
          </span>
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.currentTarget.value as StatusChamado | '')
            }
            className="h-10 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] dark:bg-[var(--cor-bg-escuro)] px-3 text-sm text-[var(--cor-texto)] outline-none"
          >
            <option value="">Todos os status</option>
            <option value="aberto">{rotulosStatus.aberto}</option>
            <option value="em-andamento">
              {rotulosStatus['em-andamento']}
            </option>
            <option value="resolvido">{rotulosStatus.resolvido}</option>
          </select>
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-[var(--cor-texto-secundario)]">
            Filtrar por prioridade
          </span>
          <select
            value={prioridade}
            onChange={(event) =>
              setPrioridade(event.currentTarget.value as PrioridadeChamado | '')
            }
            className="h-10 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] dark:bg-[var(--cor-bg-escuro)] px-3 text-sm text-[var(--cor-texto)] outline-none"
          >
            <option value="">Todas as prioridades</option>
            <option value="urgente">{rotulosPrioridade.urgente}</option>
            <option value="alta">{rotulosPrioridade.alta}</option>
            <option value="media">{rotulosPrioridade.media}</option>
            <option value="baixa">{rotulosPrioridade.baixa}</option>
          </select>
        </label>
      </div>

      <p
        aria-live="polite"
        className="py-4 text-sm text-[var(--cor-texto-secundario)]"
      >
        {chamadosFiltrados.length}{' '}
        {chamadosFiltrados.length === 1
          ? 'chamado encontrado'
          : 'chamados encontrados'}
      </p>

      {chamadosFiltrados.length > 0 ? (
        <ol
          aria-label="Resultados dos chamados"
          className="divide-y divide-[var(--cor-borda)]"
        >
          {chamadosFiltrados.map((chamado) => (
            <li
              key={chamado.id}
              className={`grid gap-3 border-l-2 py-5 pl-4 sm:pl-5 md:grid-cols-[minmax(0,1fr)_7rem_9rem] md:items-center ${classesPrioridade[chamado.prioridade]}`}
            >
              <div className="min-w-0">
                <p className="mb-1 text-xs text-[var(--cor-texto-secundario)]">
                  {chamado.id}
                </p>
                <h3 className="font-medium leading-6">{chamado.titulo}</h3>
                <p className="mt-1 text-sm text-[var(--cor-texto-secundario)]">
                  Área solicitante: {chamado.areaSolicitante}
                </p>
              </div>

              <p className="text-sm font-medium">
                {rotulosPrioridade[chamado.prioridade]}
              </p>

              <p className="flex items-center gap-2 text-sm text-[var(--cor-texto-secundario)]">
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${classesPontoStatus[chamado.status]}`}
                />
                {rotulosStatus[chamado.status]}
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <div className="border-b border-[var(--cor-borda)] py-10 text-center">
          <p className="font-medium">Nenhum chamado encontrado</p>
          <p className="mt-1 text-sm text-[var(--cor-texto-secundario)]">
            Altere a busca e/ou os filtros.
          </p>
          <button
            type="button"
            onClick={limparFiltros}
            className="mt-4 text-sm font-medium text-deskhelp-600 underline underline-offset-4"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </section>
  )
}
