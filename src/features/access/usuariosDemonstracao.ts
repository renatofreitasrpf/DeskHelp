import type { PerfilDH } from '../tickets/chamado'

export interface UsuarioDemonstracao {
  id: string
  nome: string
  perfil: PerfilDH
}

export const usuariosDemonstracao: UsuarioDemonstracao[] = [
  {
    id: 'solicitante-demo',
    nome: 'Marina Lopes - Recursos Humanos',
    perfil: 'solicitante',
  },
  {
    id: 'equipe-ti-demo',
    nome: 'Paulo Nunes - TI',
    perfil: 'suporteTI',
  },
]
