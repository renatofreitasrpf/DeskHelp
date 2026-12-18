import { LifeBuoy } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { usuariosDemonstracao } from './usuariosDemonstracao'

interface SelecionarUsuarioProps {
  aoSelecionar: (usuarioId: string) => void
}

export function SelecionarUsuario({ aoSelecionar }: SelecionarUsuarioProps) {
  const [usuarioId, setUsuarioId] = useState('')
  const [erro, setErro] = useState('')
  const navegar = useNavigate()
  const usuarioSelecionado = usuariosDemonstracao.find(
    (usuario) => usuario.id === usuarioId,
  )

  function entrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (!usuarioSelecionado) {
      setErro('Selecione um usuário para continuar.')
      return
    }

    aoSelecionar(usuarioSelecionado.id)
    navegar(
      usuarioSelecionado.perfil === 'suporteTI'
        ? '/ti'
        : '/solicitante/chamados',
    )
  }

  return (
    <section className="mx-auto max-w-md py-8">
      <div className="rounded-lg border border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] p-6 dark:bg-[var(--cor-bg-escuro)] sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-deskhelp-600 text-white">
            <LifeBuoy aria-hidden="true" size={22} />
          </span>
          <div>
            <p className="font-semibold">DeskHelp</p>
            <p className="text-sm text-[var(--cor-texto-secundario)]">
              Central de suporte
            </p>
          </div>
        </div>

        <h2 className="mt-8 text-2xl font-semibold tracking-tight">
          Entrar no DeskHelp
        </h2>
        <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
          Escolha uma conta para continuar.
        </p>

        <form onSubmit={entrar} className="mt-6 grid gap-5">
          <label className="grid gap-1.5">
            <span className="text-sm font-medium">Usuário</span>
            <select
              value={usuarioId}
              onChange={(evento) => {
                setUsuarioId(evento.currentTarget.value)
                setErro('')
              }}
              aria-invalid={Boolean(erro)}
              aria-describedby={erro ? 'erro-usuario' : undefined}
              className="h-10 campo-form focus:border-deskhelp-600 dark:bg-[var(--cor-bg-escuro)]"
              required
            >
              <option value="" disabled>
                Selecione um usuário
              </option>
              {usuariosDemonstracao.map((usuario) => (
                <option key={usuario.id} value={usuario.id}>
                  {usuario.nome}
                </option>
              ))}
            </select>
            {erro && (
              <span
                id="erro-usuario"
                role="alert"
                className="text-sm text-red-600"
              >
                {erro}
              </span>
            )}
          </label>

          <button
            type="submit"
            disabled={!usuarioId}
            className="rounded-md bg-deskhelp-600 px-4 py-2.5 text-sm font-medium text-white hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Entrar
          </button>
        </form>

        <p className="mt-5 text-xs text-[var(--cor-texto-secundario)]">
          Conta de demonstração. Ainda não é necessário informar senha.
        </p>
      </div>
    </section>
  )
}
