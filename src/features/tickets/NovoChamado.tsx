import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, type FormEvent } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { areasSolicitantes, prioridadesChamado } from './dadosChamados'
import { rotulosPrioridade } from './apresentacaoChamado'
import type { DadosNovoChamado } from './criarChamado'
import { ErroPersistenciaChamados } from './persistenciaChamados'

const classesCampoFormulario =
  'h-10 rounded-md border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] px-3 text-sm text-[var(--cor-texto)] outline-none focus:border-deskhelp-600 dark:bg-[var(--cor-bg-escuro)]'

const validacaoNovoChamado = z.object({
  titulo: z.string().trim().min(1, 'Informe o assunto do chamado.'),
  areaSolicitante: z.string().min(1, 'Selecione a área solicitante.'),
  prioridade: z.enum(prioridadesChamado),
})

interface NovoChamadoProps {
  aoCadastrar: (dados: DadosNovoChamado) => void
}

export function NovoChamado({ aoCadastrar }: NovoChamadoProps) {
  const navegar = useNavigate()
  const cadastroEmAndamento = useRef(false)
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosNovoChamado>({
    resolver: zodResolver(validacaoNovoChamado),
    defaultValues: {
      titulo: '',
      areaSolicitante: '',
      prioridade: 'media',
    },
  })

  function cadastrarChamado(dados: DadosNovoChamado) {
    clearErrors('root')

    try {
      aoCadastrar(dados)
    } catch (erro) {
      if (!(erro instanceof ErroPersistenciaChamados)) {
        throw erro
      }

      setError('root', {
        type: 'manual',
        message:
          'Não foi possível salvar o chamado. Tente novamente mais tarde.',
      })
      cadastroEmAndamento.current = false
      return
    }

    navegar('/chamados')
  }

  function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    if (cadastroEmAndamento.current) {
      event.preventDefault()
      return
    }

    cadastroEmAndamento.current = true
    void handleSubmit(
      cadastrarChamado,
      () => {
        cadastroEmAndamento.current = false
      },
    )(event).catch((erro) => {
      cadastroEmAndamento.current = false
      throw erro
    })
  }

  return (
    <section
      aria-labelledby="titulo-chamado"
      className="mx-auto max-w-2xl"
    >
      <header className="border-b border-[var(--cor-borda)] pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-deskhelp-600">
          Central de suporte
        </p>
        <h2
          id="titulo-chamado"
          className="mt-2 text-2xl font-semibold tracking-tight"
        >
          Novo chamado
        </h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          Informe os dados para abrir um chamado de atendimento.
        </p>
      </header>

      <form
        noValidate
        onSubmit={enviarFormulario}
        className="grid gap-5 py-6"
        aria-busy={isSubmitting}
      >
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Assunto</span>
          <input
            {...register('titulo')}
            aria-invalid={Boolean(errors.titulo)}
            aria-describedby={errors.titulo ? 'erro-assunto' : undefined}
            className={classesCampoFormulario}
            autoComplete="off"
            required
          />
          {errors.titulo && (
            <span
              id="erro-assunto"
              role="alert"
              className="text-sm text-red-600"
            >
              {errors.titulo.message}
            </span>
          )}
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Área solicitante</span>
          <select
            {...register('areaSolicitante')}
            aria-invalid={Boolean(errors.areaSolicitante)}
            aria-describedby={
              errors.areaSolicitante ? 'erro-area' : undefined
            }
            className={classesCampoFormulario}
            required
          >
            <option value="" disabled>
              Selecione uma área
            </option>
            {areasSolicitantes.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
          {errors.areaSolicitante && (
            <span
              id="erro-area"
              role="alert"
              className="text-sm text-red-600"
            >
              {errors.areaSolicitante.message}
            </span>
          )}
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Prioridade</span>
          <select
            {...register('prioridade')}
            className={classesCampoFormulario}
          >
            {prioridadesChamado.map((prioridade) => (
              <option key={prioridade} value={prioridade}>
                {rotulosPrioridade[prioridade]}
              </option>
            ))}
          </select>
        </label>

        {errors.root?.message && (
          <p role="alert" className="text-sm text-red-600">
            {errors.root.message}
          </p>
        )}

        <div className="flex flex-wrap gap-3 border-t border-[var(--cor-borda)] pt-5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-deskhelp-600 px-4 py-2 text-sm font-medium text-white hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cadastrar chamado
          </button>
          <Link
            to="/chamados"
            className="rounded-md border border-[var(--cor-borda)] px-4 py-2 text-sm font-medium hover:bg-[var(--cor-hover)]"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </section>
  )
}
