export type StatusChamado = 'aberto' | 'em-andamento' | 'resolvido'
export type PrioridadeChamado = 'baixa' | 'media' | 'alta' | 'urgente'

export interface Chamado {
  id: string
  titulo: string
  areaSolicitante: string
  prioridade: PrioridadeChamado
  status: StatusChamado
}

export const chamadosExemplo: Chamado[] = [
  {
    id: 'HD | 1048',
    titulo: 'Wifi nao funciona na sala de reuniões',
    areaSolicitante: 'Administração',
    prioridade: 'urgente',
    status: 'em-andamento',
  },
  {
    id: 'HD | 1041',
    titulo: 'Nao consigo entra na folha de pagamento',
    areaSolicitante: 'Recursos Humanos',
    prioridade: 'alta',
    status: 'aberto',
  },
  {
    id: 'HD | 1038',
    titulo: 'Relatório removendo acentos',
    areaSolicitante: 'Comercial',
    prioridade: 'media',
    status: 'aberto',
  },
  {
    id: 'HD | 1030',
    titulo: 'Impressora puxando duas folhas',
    areaSolicitante: 'Recepção',
    prioridade: 'media',
    status: 'em-andamento',
  },
  {
    id: 'HD | 1026',
    titulo: 'Leitor de PDF fechando sozinho',
    areaSolicitante: 'Financeiro',
    prioridade: 'baixa',
    status: 'resolvido',
  },
]
