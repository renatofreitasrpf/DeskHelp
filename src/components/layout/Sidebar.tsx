import { LayoutDashboard, TicketCheck, LifeBuoy, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

interface SidebarProps {
  menuLateralAberto: boolean
  aoFecharMenu: () => void
}

const itensNavegacaoSuporte = [
  { label: 'Visão geral', icon: LayoutDashboard, to: '/', end: true },
  { label: 'Chamados', icon: TicketCheck, to: '/chamados', end: false },
]

export function Sidebar({ menuLateralAberto, aoFecharMenu }: SidebarProps) {
  return (
    <>
      {menuLateralAberto && (
        <button
          type="button"
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 bg-slate-950/30 md:hidden"
          onClick={aoFecharMenu}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[var(--cor-borda)] bg-[var(--cor-bg-claro)] dark:bg-[var(--cor-bg-escuro)] backdrop-blur-sm transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          menuLateralAberto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-deskhelp-600 text-white">
              <LifeBuoy aria-hidden="true" size={19} />
            </span>
            <span className="text-base font-bold tracking-tight">DeskHelp</span>
          </div>
          <button
            type="button"
            aria-label="Fechar navegação"
            className="flex size-9 items-center justify-center rounded-md text-[var(--cor-texto-secundario)] md:hidden"
            onClick={aoFecharMenu}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        <nav
          aria-label="Navegação da central de suporte"
          className="flex-1 px-3 py-4"
        >
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cor-texto-secundario)]">
            Suporte de TI
          </p>
          <ul className="space-y-1">
            {itensNavegacaoSuporte.map(({ label, icon: Icon, to, end }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={aoFecharMenu}
                  className={({ isActive: ativo }) =>
                    `flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${
                      ativo
                        ? 'bg-[var(--cor-hover)] text-deskhelp-600 dark:bg-deskhelp-600/30 dark:text-[var(--cor-texto)]'
                        : 'text-[var(--cor-texto-secundario)] hover:bg-[var(--cor-hover)] hover:text-[var(--cor-texto)]'
                    }`
                  }
                >
                  <Icon aria-hidden="true" size={18} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  )
}
