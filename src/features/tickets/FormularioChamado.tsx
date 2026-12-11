import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { SetorSolicitante } from './chamado'
import { setPrioridade } from './apresentacaoChamado'
import type { DadosChamado } from './criarChamado'
import { ErroAoSalvarChamados } from './persistenciaChamados'

const prioridades = ['baixa', 'media', 'alta', 'urgente'] as const

const setoresSolicitantes = [
  'Administração',
  'Comercial',
  'Financeiro',
  'Recepção',
  'Recursos Humanos',
] as const

interface FormChamadoProps {
  titulo: string
  descricao: string
  textoBotao: string
  rotaChamados: string
  dadosIniciais: DadosChamado
  setorFixo?: SetorSolicitante
  salvar: (dados: DadosChamado) => void
}

export function FormChamado({
  titulo,
  descricao,
  textoBotao,
  rotaChamados,
  dadosIniciais,
  setorFixo,
  salvar,
}: FormChamadoProps) {
  const navegar = useNavigate()
  const salvamentoEmAndamento = useRef(false)
  const [dadosChamado, setDadosChamado] = useState<DadosChamado>(dadosIniciais)
  const [erroTitulo, setErroTitulo] = useState('')
  const [erroAoSalvar, setErroAoSalvar] = useState('')
  const [salvando, setSalvando] = useState(false)

  function enviarChamado(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    const tituloChamado = dadosChamado.titulo.trim()
    if (!tituloChamado) {
      setErroTitulo('Informe o assunto do chamado.')
      return
    }

    if (salvamentoEmAndamento.current) {
      return
    }

    setErroTitulo('')
    salvamentoEmAndamento.current = true
    setSalvando(true)
    setErroAoSalvar('')

    try {
      salvar({ ...dadosChamado, titulo: tituloChamado })
      navegar(rotaChamados)
    } catch (erro) {
      salvamentoEmAndamento.current = false
      setSalvando(false)

      if (!(erro instanceof ErroAoSalvarChamados)) {
        throw erro
      }

      setErroAoSalvar('Não foi possível salvar. Tente novamente mais tarde.')
      return
    }
  }

  return (
    <section
      aria-labelledby="titulo-formulario-chamado"
      className="mx-auto max-w-2xl"
    >
      <header className="border-b border-[var(--cor-borda)] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deskhelp-600">
          Central de suporte
        </p>
        <h2
          id="titulo-formulario-chamado"
          className="mt-2 text-2xl font-semibold tracking-tight"
        >
          {titulo}
        </h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          {descricao}
        </p>
      </header>

      <form noValidate onSubmit={enviarChamado} className="grid gap-5 py-6">
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Assunto</span>
          <input
            value={dadosChamado.titulo}
            onChange={(evento) => {
              setDadosChamado({
                ...dadosChamado,
                titulo: evento.currentTarget.value,
              })
              setErroTitulo('')
            }}
            aria-invalid={Boolean(erroTitulo)}
            aria-describedby={erroTitulo ? 'erro-assunto' : undefined}
            className="h-10 campo-form focus:border-deskhelp-600 dark:bg-[var(--cor-bg-escuro)]"
            autoComplete="off"
            required
          />
          {erroTitulo && (
            <span
              id="erro-assunto"
              role="alert"
              className="text-sm text-red-600"
            >
              {erroTitulo}
            </span>
          )}
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Área solicitante</span>
          <select
            value={dadosChamado.setorSolicitante}
            disabled={Boolean(setorFixo)}
            onChange={(evento) => {
              const setorSolicitante = setoresSolicitantes.find(
                (area) => area === evento.currentTarget.value,
              )
              if (!setorSolicitante) {
                return
              }
              setDadosChamado({
                ...dadosChamado,
                setorSolicitante,
              })
            }}
            className="h-10 campo-form focus:border-deskhelp-600 dark:bg-[var(--cor-bg-escuro)]"
            required
          >
            {setoresSolicitantes.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Prioridade</span>
          <select
            value={dadosChamado.prioridade}
            onChange={(evento) => {
              const prioridade = prioridades.find(
                (item) => item === evento.currentTarget.value,
              )
              if (!prioridade) {
                return
              }
              setDadosChamado({
                ...dadosChamado,
                prioridade,
              })
            }}
            className="h-10 campo-form focus:border-deskhelp-600 dark:bg-[var(--cor-bg-escuro)]"
          >
            {prioridades.map((opcaoPrioridade) => (
              <option key={opcaoPrioridade} value={opcaoPrioridade}>
                {setPrioridade(opcaoPrioridade).nome}
              </option>
            ))}
          </select>
        </label>

        {erroAoSalvar && (
          <p role="alert" className="text-sm text-red-600">
            {erroAoSalvar}
          </p>
        )}

        <div className="flex flex-wrap gap-3 border-t border-[var(--cor-borda)] pt-5">
          <button
            type="submit"
            disabled={salvando}
            className="botao-principal hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {textoBotao}
          </button>
          <Link
            to={rotaChamados}
            className="rounded-md border border-[var(--cor-borda)] px-4 py-2 text-sm font-medium hover:bg-[var(--cor-hover)]"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  )
}
