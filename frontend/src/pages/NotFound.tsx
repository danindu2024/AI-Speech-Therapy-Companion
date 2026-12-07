import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page">
      <h1>Page not found</h1>
      <Link to="/login">Back to login</Link>
    </main>
  )
}