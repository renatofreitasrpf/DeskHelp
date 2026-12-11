import type { Setor } from '../tickets/chamado'

export interface UsuarioDemonstracao {
  id: string
  nome: string
  perfil: 'solicitante' | 'suporteTI'
  setor: Setor
}

export const usuariosDemonstracao: UsuarioDemonstracao[] = [
  {
    id: 'solicitante-demo',
    nome: 'Marina Lopes - Recursos Humanos',
    perfil: 'solicitante',
    setor: 'Recursos Humanos',
  },
  {
    id: 'equipe-ti-demo',
    nome: 'Paulo Nunes - TI',
    perfil: 'suporteTI',
    setor: 'TI',
  },
]
