import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  return (
    <main className="page">
      <h1>Login</h1>
      <p>Real authentication comes later. For now, pick a role:</p>
      <button onClick={() => navigate('/patient')}>Continue as patient</button>{' '}
      <button onClick={() => navigate('/therapist')}>Continue as therapist</button>
    </main>
  )
}