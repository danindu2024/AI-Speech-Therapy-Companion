import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

export default function AppLayout() {
  const { role, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <>
      <header className="nav">
        <strong>Speech Therapy Companion</strong>
        <nav>
          {role && <Link to={`/${role}`}>My dashboard</Link>}
          <span>Signed in as {role}</span>
          <button onClick={handleLogout}>Log out</button>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </>
  )
}