import { createContext } from 'react'
import type { Role } from '../types'

export interface AuthContextValue {
  role: Role | null
  login: (role: Role) => void
  logout: () => void
}

// null = "no Provider above me". useAuth() checks for this.
export const AuthContext = createContext<AuthContextValue | null>(null)