import { useState, type ReactNode } from 'react'
import type { Role } from '../types'
import { AuthContext } from './AuthContext'

const STORAGE_KEY = 'role'

export function AuthProvider({ children }: { children: ReactNode }) {
  // Lazy initialiser: the function runs once, on first render only.
  const [role, setRole] = useState<Role | null>(
    () => sessionStorage.getItem(STORAGE_KEY) as Role | null,
  )

  function login(newRole: Role) {
    sessionStorage.setItem(STORAGE_KEY, newRole)
    setRole(newRole)
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY)
    setRole(null)
  }

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}