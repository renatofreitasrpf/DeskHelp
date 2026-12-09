import {
  ArrowLeftRight,
  FilePlus2,
  LayoutDashboard,
  LifeBuoy,
  TicketCheck,
  X,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import type { PerfilDH } from '../../features/tickets/chamado'

interface SidebarProps {
  perfil: PerfilDH
  menuLateralAberto: boolean
  aoFecharMenu: () => void
}

export function Sidebar({
  perfil,
  menuLateralAberto,
  aoFecharMenu,
}: SidebarProps) {
  const itensNavegacao =
    perfil === 'suporteTI'
      ? [
          { label: 'Visão geral', icon: LayoutDashboard, to: '/ti', end: true },
          {
            label: 'Todos os chamados',
            icon: TicketCheck,
            to: '/ti/chamados',
            end: false,
          },
        ]
      : [
          {
            label: 'Meus chamados',
            icon: TicketCheck,
            to: '/solicitante/chamados',
            end: true,
          },
          {
            label: 'Novo chamado',
            icon: FilePlus2,
            to: '/solicitante/chamados/novo',
            end: false,
          },
        ]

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
          aria-label={
            perfil === 'suporteTI'
              ? 'Navegação da equipe de TI'
              : 'Navegação do solicitante'
          }
          className="flex-1 px-3 py-4"
        >
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cor-texto-secundario)]">
            {perfil === 'suporteTI' ? 'Equipe de TI' : 'Solicitante'}
          </p>
          <ul className="space-y-1">
            {itensNavegacao.map(({ label, icon: Icon, to, end }) => (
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
        <Link
          to="/"
          onClick={aoFecharMenu}
          className="mx-3 mb-4 flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--cor-texto-secundario)] hover:bg-[var(--cor-hover)] hover:text-[var(--cor-texto)]"
        >
          <ArrowLeftRight aria-hidden="true" size={18} />
          Trocar usuário
        </Link>
      </aside>
    </>
  )
}
