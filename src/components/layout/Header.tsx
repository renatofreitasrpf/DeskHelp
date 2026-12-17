import { Menu, Moon, Sun } from 'lucide-react'
interface HeaderProps {
  tituloPagina: string
  perfil: 'solicitante' | 'suporteTI' | null
  nomeUsuario: string | null
  tema: 'claro' | 'escuro'
  menuLateralAberto: boolean
  aoAbrirMenu: () => void
  aoAlternarTema: () => void
}

export function Header({
  tituloPagina,
  perfil,
  nomeUsuario,
  tema,
  menuLateralAberto,
  aoAbrirMenu,
  aoAlternarTema,
}: HeaderProps) {
  const nomesUsuario = nomeUsuario?.trim().split(/\s+/) ?? []
  const iniciaisUsuario = nomesUsuario
    .slice(0, 2)
    .map((nome) => nome.charAt(0))
    .join('')
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] px-4 backdrop-blur-sm dark:bg-[var(--cor-bg-escuro)] md:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Abrir navegação"
          aria-controls="navegacao-lateral"
          aria-expanded={menuLateralAberto}
          className="botao-cabecalho md:hidden"
          onClick={aoAbrirMenu}
        >
          <Menu aria-hidden="true" size={20} />
        </button>
        <h1 className="text-base font-semibold md:text-lg">{tituloPagina}</h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={
            tema === 'claro' ? 'Ativar tema escuro' : 'Ativar tema claro'
          }
          className="botao-cabecalho border border-[var(--cor-borda)]"
          onClick={aoAlternarTema}
        >
          {tema === 'claro' ? (
            <Moon aria-hidden="true" size={18} />
          ) : (
            <Sun aria-hidden="true" size={18} />
          )}
        </button>
        {perfil && nomeUsuario && (
          <div className="flex items-center gap-2">
            <span className="hidden max-w-40 truncate text-sm font-medium sm:block">
              {nomeUsuario}
            </span>
            <div
              role="img"
              aria-label={`Usuário atual: ${nomeUsuario}`}
              className="flex size-9 items-center justify-center rounded-full bg-[var(--cor-hover)] text-xs font-bold text-deskhelp-600"
            >
              {iniciaisUsuario}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
