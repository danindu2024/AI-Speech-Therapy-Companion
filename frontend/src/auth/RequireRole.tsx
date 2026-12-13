import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import type { Role } from '../types'
import { useAuth } from './useAuth'

export function RequireRole({ role, children }: { role: Role; children: ReactNode }) {
  const auth = useAuth()
  const location = useLocation()

  if (auth.role === null) {
    // Not logged in: go to login, remember where they were heading.
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  if (auth.role !== role) {
    // Logged in as the wrong role: send them to their own dashboard.
    return <Navigate to={`/${auth.role}`} replace />
  }
  return <>{children}</>
}