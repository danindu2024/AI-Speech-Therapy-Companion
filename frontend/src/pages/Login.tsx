import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import type { Role } from '../types'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const auth = useAuth()

  // Already logged in? Skip the login page.
  if (auth.role !== null) {
    return <Navigate to={`/${auth.role}`} replace />
  }

  function signInAs(role: Role) {
    auth.login(role)
    // Go back to the page they originally wanted, if it matches their role.
    const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname
    navigate(from === `/${role}` ? from : `/${role}`, { replace: true })
  }

  return (
    <main className="page">
      <h1>Login</h1>
      <p>Real authentication comes later. For now, pick a role:</p>
      <button onClick={() => signInAs('patient')}>Continue as patient</button>{' '}
      <button onClick={() => signInAs('therapist')}>Continue as therapist</button>
    </main>
  )
}