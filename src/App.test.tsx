import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('DeskHelp', () => {
  it('abre na fila de atendimento', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Fila de atendimento' }),
    ).toBeInTheDocument()
  })

  it('mostra uma saída para endereços sem página', () => {
    const originalPath = window.location.pathname
    window.history.replaceState({}, '', '/rota-inexistente')

    try {
      render(<App />)

      expect(
        screen.getByRole('heading', { name: 'Esta página não existe' }),
      ).toBeInTheDocument()
      expect(
        screen.getByRole('link', { name: 'Ir para a visão geral' }),
      ).toHaveAttribute('href', '/')
    } finally {
      window.history.replaceState({}, '', originalPath)
    }
  })

  it('permite buscar e filtrar chamados', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Chamados' }))

    const busca = screen.getByRole('searchbox', {
      name: 'Buscar chamados',
    })
    await user.type(busca, 'pagamento')

    expect(screen.getByText('1 chamado encontrado')).toBeInTheDocument()

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filtrar por status' }),
      'em-andamento',
    )
    expect(screen.getByText('Nenhum chamado encontrado')).toBeInTheDocument()

    await user.clear(busca)
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filtrar por status' }),
      '',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filtrar por prioridade' }),
      'urgente',
    )
    expect(screen.getByText('1 chamado encontrado')).toBeInTheDocument()
  })
})
