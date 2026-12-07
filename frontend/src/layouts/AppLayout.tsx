import { Link, Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <>
      <header className="nav">
        <strong>Speech Therapy Companion</strong>
        <nav>
          <Link to="/patient">Patient</Link>
          <Link to="/therapist">Therapist</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </>
  )
}