# DeskHelp

Estou usando o DeskHelp para praticar React e TypeScript. A ideia é simples: alguém abre um chamado de TI e acompanha o atendimento até resolver.

## Quem usa

Na tela inicial, escolha uma das contas disponíveis:

- Marina Lopes entra como solicitante.
- Paulo Nunes entra pela área de TI.

Ainda não existe sistema de login. A conta escolhida fica guardada no navegador apenas para demonstrar os dois tipos de uso.

## Funções

Quem abre chamado pode cadastrar uma solicitação, acompanhar os chamados que fez, consultar os detalhes, adicionar comentários e marcar a conclusão.

Na área de TI dá para ver toda a fila, consultar detalhes, aceitar chamados abertos, alterar chamados que ainda não foram concluídos e excluir chamados. O histórico registra a criação, edição, atendimento, conclusão e os comentários. Quando um chamado é concluído, o sistema guarda se foi pela TI ou pelo solicitante.

Também dá para filtrar por status ou prioridade e alternar entre tema claro e escuro.

Os chamados e a preferência de tema ficam no `localStorage` deste navegador. Não há sincronização entre computadores. Os pré-registros são apenas exemplos.

## Tecnologias

- React e TypeScript
- Vite
- Tailwind CSS
- Lucide
- Vitest + Testing Library

## Executar

```bash
git clone https://github.com/renatofreitasrpf/DeskHelp.git
cd DeskHelp
npm install
npm run dev
```

Para verificar o projeto:

```bash
npm test
npm run lint
npm run build
```

## Licença

MIT. Consulte o arquivo [LICENSE](LICENSE).
