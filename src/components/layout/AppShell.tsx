import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import type { PerfilDH } from '../../features/tickets/chamado'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

interface AppShellProps {
  children: ReactNode
  nomeUsuario: string | null
}

export function AppShell({ children, nomeUsuario }: AppShellProps) {
  const { pathname } = useLocation()
  const [pathMenuAberto, setPathMenuAberto] = useState<string | null>(null)
  const menuLateralAberto = pathMenuAberto === pathname
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const perfil: PerfilDH | null = normalizedPath.startsWith('/ti')
    ? 'suporteTI'
    : normalizedPath.startsWith('/solicitante')
      ? 'solicitante'
      : null
  const titulo =
    normalizedPath === '/'
      ? 'Selecionar usuário'
      : normalizedPath === '/ti'
        ? 'Visão geral'
        : normalizedPath === '/ti/chamados'
          ? 'Todos os chamados'
          : normalizedPath === '/solicitante/chamados'
            ? 'Meus chamados'
            : normalizedPath.endsWith('/novo')
              ? 'Abrir chamado'
              : normalizedPath.endsWith('/editar')
                ? 'Editar chamado'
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
      <div className={perfil ? 'flex' : 'min-h-screen'}>
        {perfil && (
          <Sidebar
            perfil={perfil}
            menuLateralAberto={menuLateralAberto}
            aoFecharMenu={() => setPathMenuAberto(null)}
          />
        )}
        <div className="min-w-0 flex-1">
          <Header
            tituloPagina={titulo}
            perfil={perfil}
            nomeUsuario={nomeUsuario}
            tema={tema}
            aoAbrirMenu={() => setPathMenuAberto(pathname)}
            aoAlternarTema={() =>
              setTema((temaAtual) =>
                temaAtual === 'claro' ? 'escuro' : 'claro',
              )
            }
          />
          <main className={perfil ? 'px-4 py-6 md:px-8' : 'px-4 py-10 md:px-8'}>
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
