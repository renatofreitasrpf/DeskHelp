import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation()
  const [pathMenuAberto, setPathMenuAberto] = useState<string | null>(null)
  const menuLateralAberto = pathMenuAberto === pathname
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const titulo =
    normalizedPath === '/'
      ? 'Visão geral'
      : normalizedPath === '/chamados'
        ? 'Chamados'
        : normalizedPath === '/chamados/novo'
          ? 'Novo chamado'
          : 'Página não encontrada'
  const [tema, setTema] = useState<'claro' | 'escuro'>(() => {
    const temaSalvo = localStorage.getItem('tema-deskhelp')
    return temaSalvo === 'escuro' ? 'escuro' : 'claro'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    localStorage.setItem('tema-deskhelp', tema)
  }, [tema])

  return (
    <div className="min-h-screen bg-[var(--cor-bg)] text-[var(--cor-texto)]">
      <div className="flex">
        <Sidebar
          menuLateralAberto={menuLateralAberto}
          aoFecharMenu={() => setPathMenuAberto(null)}
        />
        <div className="min-w-0 flex-1">
          <Header
            tituloPagina={titulo}
            tema={tema}
            aoAbrirMenu={() => setPathMenuAberto(pathname)}
            aoAlternarTema={() =>
              setTema((temaAtual) =>
                temaAtual === 'claro' ? 'escuro' : 'claro',
              )
            }
          />
          <main className="px-4 py-6 md:px-8">{children}</main>
        </div>
      </div>
    </div>
  )
}
