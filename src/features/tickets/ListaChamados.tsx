import { useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Chamado, Prioridade, Status } from './chamado'
import { setPrioridade, setStatus } from './apresentacaoChamado'
import { filtrarChamados } from './regrasChamados'
import { ErroAoSalvarChamados } from './persistenciaChamados'

interface ListaChamadosProps {
  perfil: 'solicitante' | 'suporteTI'
  nomeUsuario: string
  chamados: Chamado[]
  aoAceitar: (id: string) => void
  aoConcluir: (
    id: string,
    perfil: 'solicitante' | 'suporteTI',
    nomeUsuario: string,
  ) => void
  aoExcluir: (id: string) => void
}

interface ItemChamadoProps {
  chamado: Chamado
  perfil: 'solicitante' | 'suporteTI'
  nomeUsuario: string
  aoAceitar: (id: string) => void
  aoConcluir: (
    id: string,
    perfil: 'solicitante' | 'suporteTI',
    nomeUsuario: string,
  ) => void
  aoExcluir: (id: string) => void
  executarAcao: (acao: () => void, mensagemErro: string) => void
}

function ItemChamado({
  chamado,
  perfil,
  nomeUsuario,
  aoAceitar,
  aoConcluir,
  aoExcluir,
  executarAcao,
}: ItemChamadoProps) {
  const estiloPrioridade = setPrioridade(chamado.prioridade)
  const estiloStatus = setStatus(chamado.status)
  const rotaPerfil = perfil === 'suporteTI' ? '/ti' : '/solicitante'

  function confirmarConclusao() {
    if (!window.confirm(`Marcar o chamado ${chamado.id} como concluído?`)) {
      return
    }

    executarAcao(
      () => aoConcluir(chamado.id, perfil, nomeUsuario),
      'Não foi possível concluir o chamado. Tente novamente mais tarde.',
    )
  }

  function confirmarExclusao() {
    if (
      !window.confirm(
        `Excluir o chamado ${chamado.id}? Esta ação não pode ser desfeita.`,
      )
    ) {
      return
    }

    executarAcao(
      () => aoExcluir(chamado.id),
      'Não foi possível excluir o chamado. Tente novamente mais tarde.',
    )
  }

  return (
    <li
      className={`grid gap-3 border-l-2 py-5 pl-4 sm:pl-5 md:grid-cols-[minmax(0,1fr)_7rem_9rem_auto] md:items-center ${estiloPrioridade.classe}`}
    >
      <div className="min-w-0">
        <p className="mb-1 text-xs text-[var(--cor-texto-secundario)]">
          {chamado.id}
        </p>
        <h3 className="font-medium leading-6">{chamado.titulo}</h3>
        <p className="mt-1 text-sm text-[var(--cor-texto-secundario)]">
          Solicitante: {chamado.setorSolicitante}
        </p>
        {chamado.concluidoPor && chamado.concluidoEm && (
          <p className="mt-1 text-sm text-[var(--cor-texto-secundario)]">
            Concluído por: {chamado.concluidoPor}
            {' em '}
            <time dateTime={chamado.concluidoEm}>
              {new Intl.DateTimeFormat('pt-BR', {
                dateStyle: 'short',
                timeStyle: 'short',
              }).format(new Date(chamado.concluidoEm))}
            </time>
          </p>
        )}
      </div>

      <p className="text-sm font-medium">{estiloPrioridade.nome}</p>

      <p className="flex items-center gap-2 text-sm text-[var(--cor-texto-secundario)]">
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${estiloStatus.ponto}`}
        />
        {estiloStatus.nome}
      </p>

      <div className="flex flex-wrap gap-3 text-sm">
        <Link
          to={`${rotaPerfil}/chamados/${encodeURIComponent(chamado.id)}`}
          aria-label={`Detalhes do chamado ${chamado.id}`}
          className="font-medium text-deskhelp-600 underline underline-offset-4"
        >
          Detalhes
        </Link>
        {perfil === 'suporteTI' && chamado.status === 'aberto' && (
          <button
            type="button"
            aria-label={`Aceitar chamado ${chamado.id}`}
            onClick={() =>
              executarAcao(
                () => aoAceitar(chamado.id),
                'Não foi possível aceitar o chamado. Tente novamente mais tarde.',
              )
            }
            className="font-medium text-deskhelp-600 underline underline-offset-4"
          >
            Aceitar
          </button>
        )}
        {perfil === 'suporteTI' && chamado.status !== 'finalizado' && (
          <Link
            to={`/ti/chamados/${encodeURIComponent(chamado.id)}/editar`}
            aria-label={`Editar chamado ${chamado.id}`}
            className="font-medium text-deskhelp-600 underline underline-offset-4"
          >
            Editar
          </Link>
        )}
        {chamado.status !== 'finalizado' && (
          <button
            type="button"
            aria-label={`Concluir chamado ${chamado.id}`}
            onClick={confirmarConclusao}
            className="font-medium text-[var(--cor-texto-secundario)] underline underline-offset-4"
          >
            Concluir
          </button>
        )}
        {perfil === 'suporteTI' && (
          <button
            type="button"
            aria-label={`Excluir chamado ${chamado.id}`}
            onClick={confirmarExclusao}
            className="font-medium text-red-600 underline underline-offset-4"
          >
            Excluir
          </button>
        )}
      </div>
    </li>
  )
}

export function ListaChamados({
  perfil,
  nomeUsuario,
  chamados,
  aoAceitar,
  aoConcluir,
  aoExcluir,
}: ListaChamadosProps) {
  const [busca, setBusca] = useState('')
  const [statusFiltro, setStatusFiltro] = useState<Status | ''>('')
  const [prioridadeFiltro, setPrioridadeFiltro] = useState<Prioridade | ''>('')
  const [erroDaAcao, setErroDaAcao] = useState('')
  const chamadosFiltrados = filtrarChamados(chamados, {
    texto: busca,
    status: statusFiltro,
    prioridade: prioridadeFiltro,
  })

  function limparFiltros() {
    setBusca('')
    setStatusFiltro('')
    setPrioridadeFiltro('')
  }

  function executarAcao(acao: () => void, mensagemErro: string) {
    setErroDaAcao('')
    try {
      acao()
    } catch (erro) {
      if (!(erro instanceof ErroAoSalvarChamados)) {
        throw erro
      }
      setErroDaAcao(mensagemErro)
    }
  }

  const tituloLista =
    perfil === 'suporteTI' ? 'Fila da equipe de TI' : 'Meus chamados'

  return (
    <section aria-labelledby="tickets-title" className="mx-auto max-w-5xl">
      <header className="border-b border-[var(--cor-borda)] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deskhelp-600">
          {perfil === 'suporteTI'
            ? 'Central de suporte'
            : 'Portal do solicitante'}
        </p>
        <h2
          id="tickets-title"
          className="mt-2 text-2xl font-semibold tracking-tight"
        >
          {tituloLista}
        </h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          {perfil === 'suporteTI'
            ? 'Pesquise pelo número, assunto ou área do chamado.'
            : 'Aqui ficam os chamados que você abriu neste navegador.'}
        </p>
        {perfil === 'solicitante' && (
          <Link
            to="/solicitante/chamados/novo"
            className="mt-4 inline-flex botao-principal hover:brightness-90"
          >
            Abrir chamado
          </Link>
        )}
      </header>

      <div className="grid gap-3 border-b border-[var(--cor-borda)] py-5 sm:grid-cols-[minmax(0,1fr)_12rem_12rem]">
        <label className="grid gap-1">
          <span className="text-xs font-medium text-[var(--cor-texto-secundario)]">
            Buscar chamados
          </span>
          <span className="flex h-10 items-center gap-2 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] px-3 text-[var(--cor-texto-secundario)] dark:bg-[var(--cor-bg-escuro)]">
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
            value={statusFiltro}
            onChange={(event) =>
              setStatusFiltro(event.currentTarget.value as Status | '')
            }
            className="h-10 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] px-3 text-sm text-[var(--cor-texto)] outline-none dark:bg-[var(--cor-bg-escuro)]"
          >
            <option value="">Todos os status</option>
            <option value="aberto">{setStatus('aberto').nome}</option>
            <option value="em-andamento">
              {setStatus('em-andamento').nome}
            </option>
            <option value="finalizado">{setStatus('finalizado').nome}</option>
          </select>
        </label>

        <label className="grid gap-1">
          <span className="text-xs font-medium text-[var(--cor-texto-secundario)]">
            Filtrar por prioridade
          </span>
          <select
            value={prioridadeFiltro}
            onChange={(event) =>
              setPrioridadeFiltro(event.currentTarget.value as Prioridade | '')
            }
            className="h-10 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] px-3 text-sm text-[var(--cor-texto)] outline-none dark:bg-[var(--cor-bg-escuro)]"
          >
            <option value="">Todas as prioridades</option>
            <option value="urgente">{setPrioridade('urgente').nome}</option>
            <option value="alta">{setPrioridade('alta').nome}</option>
            <option value="media">{setPrioridade('media').nome}</option>
            <option value="baixa">{setPrioridade('baixa').nome}</option>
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
            <ItemChamado
              key={chamado.id}
              chamado={chamado}
              perfil={perfil}
              nomeUsuario={nomeUsuario}
              aoAceitar={aoAceitar}
              aoConcluir={aoConcluir}
              aoExcluir={aoExcluir}
              executarAcao={executarAcao}
            />
          ))}
        </ol>
      ) : (
        <div className="border-b border-[var(--cor-borda)] py-10 text-center">
          <p className="font-medium">Nenhum chamado encontrado</p>
          <p className="mt-1 text-sm text-[var(--cor-texto-secundario)]">
            {perfil === 'suporteTI'
              ? 'Altere a busca e/ou os filtros.'
              : 'Os chamados que você abrir aparecerão aqui.'}
          </p>
          {chamados.length > 0 && (
            <button
              type="button"
              onClick={limparFiltros}
              className="mt-4 text-sm font-medium text-deskhelp-600 underline underline-offset-4"
            >
              Limpar filtros
            </button>
          )}
        </div>
      )}

      {erroDaAcao && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {erroDaAcao}
        </p>
      )}
    </section>
  )
}
