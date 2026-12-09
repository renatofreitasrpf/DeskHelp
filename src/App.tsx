import { useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { SelecionarUsuario } from './features/access/SelecionarUsuario'
import { usuariosDemonstracao } from './features/access/usuariosDemonstracao'
import { Dashboard } from './features/dashboard/Dashboard'
import { EditarChamado } from './features/tickets/EditarChamado'
import { ListaChamados } from './features/tickets/ListaChamados'
import { NovoChamado } from './features/tickets/NovoChamado'
import { useChamados } from './features/tickets/useChamados'

function PaginaNaoEncontrada() {
  return (
    <section className="mx-auto max-w-xl py-12">
      <h2 className="text-xl font-semibold">Esta página não existe</h2>
      <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
        Página não encontrada, volte para o início.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex botao-principal hover:brightness-90"
      >
        Voltar
      </Link>
    </section>
  )
}

function App() {
  const [usuarioAtualId, setUsuarioAtualId] = useState(() =>
    localStorage.getItem('deskhelp-usuario-atual'),
  )
  const usuarioAtual =
    usuariosDemonstracao.find((usuario) => usuario.id === usuarioAtualId) ??
    null
  const reqId =
    usuarioAtual?.perfil === 'solicitante'
      ? (localStorage.getItem('deskhelp-id-solicitante') ?? usuarioAtual.id)
      : null
  const {
    chamados,
    cadastrarChamado,
    editarChamado,
    aceitarChamado,
    concluirChamado,
  } = useChamados()

  function selecionarUsuario(usuarioId: string) {
    localStorage.setItem('deskhelp-usuario-atual', usuarioId)
    setUsuarioAtualId(usuarioId)
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell nomeUsuario={usuarioAtual?.nome.split(' - ')[0] ?? null}>
        <Routes>
          <Route
            path="/"
            element={<SelecionarUsuario aoSelecionar={selecionarUsuario} />}
          />
          <Route
            path="/ti"
            element={
              usuarioAtual?.perfil === 'suporteTI' ? (
                <Dashboard chamados={chamados} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/ti/chamados"
            element={
              usuarioAtual?.perfil === 'suporteTI' ? (
                <ListaChamados
                  perfil="suporteTI"
                  chamados={chamados}
                  aoAceitar={aceitarChamado}
                  aoConcluir={concluirChamado}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/solicitante/chamados"
            element={
              reqId ? (
                <ListaChamados
                  perfil="solicitante"
                  chamados={chamados.filter(
                    (chamado) => chamado.reqId === reqId,
                  )}
                  aoAceitar={aceitarChamado}
                  aoConcluir={concluirChamado}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/solicitante/chamados/novo"
            element={
              reqId ? (
                <NovoChamado reqId={reqId} aoCadastrar={cadastrarChamado} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/ti/chamados/:id/editar"
            element={
              usuarioAtual?.perfil === 'suporteTI' ? (
                <EditarChamado chamados={chamados} aoEditar={editarChamado} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App
