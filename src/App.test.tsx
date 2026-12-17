import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

async function entrarComo(
  user: ReturnType<typeof userEvent.setup>,
  usuarioId: string,
) {
  await user.selectOptions(
    screen.getByRole('combobox', { name: 'Usuário' }),
    usuarioId,
  )
  await user.click(screen.getByRole('button', { name: 'Entrar' }))
}

describe('DeskHelp', () => {
  beforeEach(() => {
    localStorage.removeItem('chamados')
    localStorage.removeItem('deskhelp-id-solicitante')
    localStorage.removeItem('deskhelp-usuario-atual')
    localStorage.removeItem('tema-deskhelp')
    window.history.replaceState({}, '', '/')
  })

  it('abre na tela de acesso', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Entrar no DeskHelp' }),
    ).toBeInTheDocument()
  })

  it('alterna o tema e mantém a escolha após recarregar', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    await user.click(screen.getByRole('button', { name: 'Ativar tema escuro' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'escuro')
    expect(localStorage.getItem('tema-deskhelp')).toBe('escuro')

    unmount()
    render(<App />)

    expect(document.documentElement).toHaveAttribute('data-theme', 'escuro')
    expect(
      screen.getByRole('button', { name: 'Ativar tema claro' }),
    ).toBeInTheDocument()
  })

  it('entra com o usuário selecionado', async () => {
    const user = userEvent.setup()
    render(<App />)

    await entrarComo(user, 'solicitante-demo')

    expect(localStorage.getItem('deskhelp-usuario-atual')).toBe(
      'solicitante-demo',
    )
    expect(
      screen.getByRole('heading', { name: 'Meus chamados', level: 2 }),
    ).toBeInTheDocument()
    expect(screen.getByText('Marina Lopes')).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: 'Usuário atual: Marina Lopes',
      }),
    ).toHaveTextContent('ML')
  })

  it('expõe o estado do menu lateral para tecnologias assistivas', async () => {
    const user = userEvent.setup()
    render(<App />)

    await entrarComo(user, 'equipe-ti-demo')
    const botaoMenu = screen.getByRole('button', { name: 'Abrir navegação' })

    expect(botaoMenu).toHaveAttribute('aria-controls', 'navegacao-lateral')
    expect(botaoMenu).toHaveAttribute('aria-expanded', 'false')

    await user.click(botaoMenu)

    expect(botaoMenu).toHaveAttribute('aria-expanded', 'true')

    await user.click(screen.getByRole('button', { name: 'Fechar menu' }))

    expect(botaoMenu).toHaveAttribute('aria-expanded', 'false')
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

    await entrarComo(user, 'equipe-ti-demo')
    await user.click(screen.getByRole('link', { name: 'Todos os chamados' }))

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

    await entrarComo(user, 'solicitante-demo')
    expect(
      screen.getByText('Os chamados que você abrir aparecerão aqui.'),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Abrir chamado' }))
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

    await user.click(screen.getByRole('link', { name: 'Trocar usuário' }))
    await entrarComo(user, 'equipe-ti-demo')
    await user.click(screen.getByRole('link', { name: 'Visão geral' }))
    expect(screen.getByText('6 chamados registrados')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Acesso ao sistema de ponto' }),
    ).toBeInTheDocument()

    unmount()
    window.history.replaceState({}, '', '/')
    render(<App />)
    await entrarComo(user, 'solicitante-demo')

    expect(
      screen.getByRole('heading', { name: 'Acesso ao sistema de ponto' }),
    ).toBeInTheDocument()
  })

  it('permite editar os dados de um chamado ainda aberto', async () => {
    const user = userEvent.setup()
    render(<App />)

    await entrarComo(user, 'equipe-ti-demo')
    await user.click(screen.getByRole('link', { name: 'Todos os chamados' }))
    await user.click(
      screen.getByRole('link', { name: 'Editar chamado HD | 1041' }),
    )

    expect(
      screen.getByRole('heading', { name: 'Editar chamado', level: 2 }),
    ).toBeInTheDocument()
    await user.clear(screen.getByRole('textbox', { name: 'Assunto' }))
    await user.type(
      screen.getByRole('textbox', { name: 'Assunto' }),
      'Acesso à folha de pagamento',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Área solicitante' }),
      'Financeiro',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Prioridade' }),
      'urgente',
    )
    await user.click(screen.getByRole('button', { name: 'Salvar alterações' }))

    const chamadoEditado = await screen.findByRole('heading', {
      name: 'Acesso à folha de pagamento',
    })
    const linhaDoChamado = chamadoEditado.closest('li')
    expect(linhaDoChamado?.textContent).toContain('Solicitante: Financeiro')
    expect(linhaDoChamado?.textContent).toContain('Urgente')
    expect(linhaDoChamado?.textContent).toContain('Aberto')

    await user.click(
      screen.getByRole('link', { name: 'Detalhes do chamado HD | 1041' }),
    )
    expect(screen.getByText('Chamado editado')).toBeInTheDocument()
  })

  it('mostra detalhes, salva comentários e registra as atividades', async () => {
    const user = userEvent.setup()
    render(<App />)

    await entrarComo(user, 'solicitante-demo')
    await user.click(screen.getByRole('link', { name: 'Abrir chamado' }))
    await user.type(
      screen.getByRole('textbox', { name: 'Assunto' }),
      'Acesso ao sistema de ponto',
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Área solicitante' }),
      'Recursos Humanos',
    )
    await user.click(screen.getByRole('button', { name: 'Cadastrar chamado' }))
    await user.click(
      await screen.findByRole('link', {
        name: 'Detalhes do chamado HD | 1049',
      }),
    )

    expect(
      screen.getByRole('heading', { name: 'Detalhes do chamado' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Chamado criado')).toBeInTheDocument()
    await user.type(
      screen.getByRole('textbox', { name: 'Adicionar comentário' }),
      'Já reiniciei o computador.',
    )
    await user.click(screen.getByRole('button', { name: 'Enviar comentário' }))

    expect(screen.getByText('Já reiniciei o computador.')).toBeInTheDocument()
    expect(screen.getByText('Comentário adicionado')).toBeInTheDocument()
    const chamadoSalvo = JSON.parse(
      localStorage.getItem('chamados') ?? '[]',
    ).find((chamado: { id: string }) => chamado.id === 'HD | 1049')
    expect(chamadoSalvo.comentarios).toHaveLength(1)
    expect(chamadoSalvo.historico).toHaveLength(2)
  })

  it('permite à equipe de TI excluir um chamado após confirmação', async () => {
    const user = userEvent.setup()
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(true)

    try {
      render(<App />)
      await entrarComo(user, 'equipe-ti-demo')
      await user.click(screen.getByRole('link', { name: 'Todos os chamados' }))
      await user.click(
        screen.getByRole('button', { name: 'Excluir chamado HD | 1041' }),
      )

      expect(
        screen.queryByRole('heading', {
          name: 'Nao consigo entra na folha de pagamento',
        }),
      ).not.toBeInTheDocument()
      expect(confirmar).toHaveBeenCalledWith(
        'Excluir o chamado HD | 1041? Esta ação não pode ser desfeita.',
      )
      expect(
        JSON.parse(localStorage.getItem('chamados') ?? '[]').some(
          (chamado: { id: string }) => chamado.id === 'HD | 1041',
        ),
      ).toBe(false)
    } finally {
      confirmar.mockRestore()
    }
  })

  it('permite aceitar e concluir um chamado pela equipe de TI', async () => {
    const user = userEvent.setup()
    const confirmar = vi
      .spyOn(window, 'confirm')
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true)
    const { unmount } = render(<App />)

    try {
      await entrarComo(user, 'equipe-ti-demo')
      await user.click(screen.getByRole('link', { name: 'Todos os chamados' }))
      const titulo = screen.getByRole('heading', {
        name: 'Nao consigo entra na folha de pagamento',
      })
      const linhaDoChamado = titulo.closest('li')
      const botaoAceitar = screen.getByRole('button', {
        name: 'Aceitar chamado HD | 1041',
      })

      await user.click(botaoAceitar)
      expect(linhaDoChamado?.textContent).toContain('Em andamento')
      expect(
        screen.queryByRole('button', { name: 'Aceitar chamado HD | 1041' }),
      ).not.toBeInTheDocument()

      const botaoConcluir = screen.getByRole('button', {
        name: 'Concluir chamado HD | 1041',
      })

      await user.click(botaoConcluir)
      expect(linhaDoChamado?.textContent).toContain('Em andamento')

      await user.click(botaoConcluir)
      expect(linhaDoChamado?.textContent).toContain('Finalizado')
      expect(linhaDoChamado?.textContent).toContain(
        'Concluído por: Paulo Nunes',
      )
      expect(
        screen.queryByRole('link', { name: 'Editar chamado HD | 1041' }),
      ).not.toBeInTheDocument()

      const chamadosSalvos = JSON.parse(
        localStorage.getItem('chamados') ?? '[]',
      )
      expect(
        chamadosSalvos.find(
          (chamado: { id: string }) => chamado.id === 'HD | 1041',
        )?.status,
      ).toBe('finalizado')
      expect(
        chamadosSalvos.find(
          (chamado: { id: string }) => chamado.id === 'HD | 1041',
        )?.concluidoPor,
      ).toBe('Paulo Nunes')

      await user.click(
        screen.getByRole('link', { name: 'Detalhes do chamado HD | 1041' }),
      )
      expect(
        screen.getByText('Chamado aceito pela equipe de TI'),
      ).toBeInTheDocument()
      expect(screen.getByText('Chamado concluído')).toBeInTheDocument()
    } finally {
      confirmar.mockRestore()
      unmount()
    }
  })

  it('permite ao solicitante concluir um chamado que abriu', async () => {
    const user = userEvent.setup()
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(true)

    try {
      render(<App />)
      await entrarComo(user, 'solicitante-demo')
      await user.click(screen.getByRole('link', { name: 'Abrir chamado' }))
      await user.type(
        screen.getByRole('textbox', { name: 'Assunto' }),
        'Acesso ao sistema de ponto',
      )
      await user.selectOptions(
        screen.getByRole('combobox', { name: 'Área solicitante' }),
        'Recursos Humanos',
      )
      await user.click(
        screen.getByRole('button', { name: 'Cadastrar chamado' }),
      )

      const titulo = await screen.findByRole('heading', {
        name: 'Acesso ao sistema de ponto',
      })
      const linhaDoChamado = titulo.closest('li')

      await user.click(
        screen.getByRole('button', { name: 'Concluir chamado HD | 1049' }),
      )

      expect(linhaDoChamado?.textContent).toContain('Finalizado')
      expect(linhaDoChamado?.textContent).toContain(
        'Concluído por: Marina Lopes',
      )

      const chamadosSalvos = JSON.parse(
        localStorage.getItem('chamados') ?? '[]',
      )
      expect(
        chamadosSalvos.find(
          (chamado: { id: string }) => chamado.id === 'HD | 1049',
        )?.concluidoPor,
      ).toBe('Marina Lopes')
    } finally {
      confirmar.mockRestore()
    }
  })

  it('não permite abrir a edição de um chamado concluído', () => {
    const caminhoOriginal = window.location.pathname
    const idChamado = encodeURIComponent('HD | 1026')
    localStorage.setItem('deskhelp-usuario-atual', 'equipe-ti-demo')
    window.history.replaceState({}, '', `/ti/chamados/${idChamado}/editar`)

    try {
      render(<App />)

      expect(
        screen.getByRole('heading', { name: 'Chamado finalizado' }),
      ).toBeInTheDocument()
      expect(
        screen.getByText('Chamados finalizados não podem mais ser editados.'),
      ).toBeInTheDocument()
    } finally {
      window.history.replaceState({}, '', caminhoOriginal)
    }
  })

  it('inicia com uma área selecionada e exige o assunto', async () => {
    const user = userEvent.setup()
    render(<App />)

    await entrarComo(user, 'solicitante-demo')
    await user.click(screen.getByRole('link', { name: 'Abrir chamado' }))
    expect(screen.getByRole('textbox', { name: 'Assunto' })).toBeRequired()
    const area = screen.getByRole('combobox', { name: 'Área solicitante' })
    expect(area).toHaveValue('Recursos Humanos')
    expect(area).toBeDisabled()
    expect(area.querySelector('option[value=""]')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Cadastrar chamado' }))

    expect(
      screen.getByText('Informe o assunto do chamado.'),
    ).toBeInTheDocument()
  })

  it('informa quando o navegador não consegue salvar o chamado', async () => {
    const user = userEvent.setup()
    render(<App />)

    await entrarComo(user, 'solicitante-demo')
    await user.click(screen.getByRole('link', { name: 'Abrir chamado' }))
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
        'Não foi possível salvar. Tente novamente mais tarde.',
      )
    } finally {
      salvarNoNavegador.mockRestore()
    }
  })
})
