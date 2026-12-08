import { Menu, Moon, Sun } from 'lucide-react'

interface HeaderProps {
  tituloPagina: string
  tema: 'claro' | 'escuro'
  aoAbrirMenu: () => void
  aoAlternarTema: () => void
}

export function Header({
  tituloPagina,
  tema,
  aoAbrirMenu,
  aoAlternarTema,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] dark:bg-[var(--cor-bg-escuro)] px-4 backdrop-blur-sm md:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Abrir navegação"
          className="flex size-9 items-center justify-center rounded-md text-[var(--cor-texto-secundario)] md:hidden"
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
            tema === 'claro'
              ? 'Ativar tema escuro'
              : 'Ativar tema claro'
          }
          className="flex size-9 items-center justify-center rounded-md border border-[var(--cor-borda)] text-[var(--cor-texto-secundario)]"
          onClick={aoAlternarTema}
        >
          {tema === 'claro' ? (
            <Moon aria-hidden="true" size={18} />
          ) : (
            <Sun aria-hidden="true" size={18} />
          )}
        </button>
        <div
          role="img"
          aria-label="Equipe de TI"
          className="flex size-9 items-center justify-center rounded-full bg-[var(--cor-hover)] text-xs font-bold text-deskhelp-600"
        >
          TI
        </div>
      </div>
    </header>
  )
}
