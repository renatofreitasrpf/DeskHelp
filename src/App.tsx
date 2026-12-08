import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { Dashboard } from './features/dashboard/Dashboard'
import { ListaChamados } from './features/tickets/ListaChamados'

function PaginaNaoEncontrada() {
  return (
    <section className="mx-auto max-w-xl py-12">
      <h2 className="text-xl font-semibold">Esta página não existe</h2>
      <p className="mt-2 text-sm text-[var(--cor-texto-secundario)]">
        Página não encontrada, volte para o início.
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex rounded-md bg-deskhelp-600 px-4 py-2 text-sm font-medium text-white hover:brightness-90"
      >
        Voltar
      </Link>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chamados" element={<ListaChamados />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App
