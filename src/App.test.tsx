import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('DeskHelp', () => {
  beforeEach(() => {
    localStorage.removeItem('deskhelp-chamados')
  })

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
      expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute(
        'href',
        '/',
      )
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

  it('cadastra um chamado e mantém os dados após recarregar a aplicação', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    await user.click(screen.getByRole('link', { name: 'Chamados' }))
    await user.click(screen.getByRole('link', { name: 'Novo chamado' }))
    await user.type(
      screen.getByRole('textbox', { name: 'Assunto' }),
      'Acesso ao sistema de ponto',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Área solicitante' }),
      'Recursos Humanos',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Prioridade' }),
      'alta',
    )
    expect(screen.getByRole('textbox', { name: 'Assunto' })).toHaveValue(
      'Acesso ao sistema de ponto',
    )
    expect(
      screen.getByRole('combobox', { name: 'Área solicitante' }),
    ).toHaveValue('Recursos Humanos')
    await user.dblClick(
      screen.getByRole('button', { name: 'Cadastrar chamado' }),
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Acesso ao sistema de ponto',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('HD | 1049')).toBeInTheDocument()
    const linhaCriada = screen
      .getByRole('heading', { name: 'Acesso ao sistema de ponto' })
      .closest('li')
    expect(linhaCriada?.textContent).toContain('Aberto')

    await user.click(screen.getByRole('link', { name: 'Visão geral' }))
    expect(screen.getByText('6 chamados registrados')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Acesso ao sistema de ponto' }),
    ).toBeInTheDocument()

    unmount()
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Acesso ao sistema de ponto' }),
    ).toBeInTheDocument()
  })

  it('valida os campos obrigatórios do cadastro', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Chamados' }))
    await user.click(screen.getByRole('link', { name: 'Novo chamado' }))
    expect(screen.getByRole('textbox', { name: 'Assunto' })).toBeRequired()
    expect(
      screen.getByRole('combobox', { name: 'Área solicitante' }),
    ).toBeRequired()
    await user.click(screen.getByRole('button', { name: 'Cadastrar chamado' }))

    expect(
      screen.getByText('Informe o assunto do chamado.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Selecione a área solicitante.'),
    ).toBeInTheDocument()
  })

  it('informa quando o navegador não consegue salvar o chamado', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: 'Chamados' }))
    await user.click(screen.getByRole('link', { name: 'Novo chamado' }))
    await user.type(
      screen.getByRole('textbox', { name: 'Assunto' }),
      'Acesso ao sistema de ponto',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Área solicitante' }),
      'Recursos Humanos',
    )

    const salvarNoNavegador = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new DOMException('Armazenamento indisponível')
      })

    try {
      await user.click(
        screen.getByRole('button', { name: 'Cadastrar chamado' }),
      )

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Não foi possível salvar o chamado.',
      )
    } finally {
      salvarNoNavegador.mockRestore()
    }
  })
})
