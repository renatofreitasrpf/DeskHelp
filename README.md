# DeskHelp

Estou criando o DeskHelp para praticar React e TypeScript com uma central simples de chamados de TI. O projeto ainda está no começo: por enquanto, tem o layout e uma fila preenchida com exemplos fictícios.

## O que já funciona

- Layout que se adapta a telas menores.
- Tema claro e escuro, com a escolha salva no navegador.
- Fila de chamados ordenada por prioridade.
- Lista de chamados com busca e filtros por status e prioridade.
- Cadastro de chamados com validação e salvamento no navegador.

## Próximas etapas

- Editar e remover chamados.
- Adicionar uma tela com os detalhes de cada chamado.

## Ferramentas

- React e TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Vitest e Testing Library

## Rodar no computador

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

Não há backend. A fila inicial usa exemplos fictícios; os novos chamados ficam salvos no navegador e não são sincronizados entre dispositivos.

## Licença

MIT. Consulte o arquivo [LICENSE](LICENSE).
