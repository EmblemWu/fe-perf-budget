import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="stack-lg">
      <h2>404 - Page Not Found</h2>
      <p>The requested route does not exist.</p>
      <Link to="/" className="button-link">
        Back to Home
      </Link>
    </section>
  )
}
