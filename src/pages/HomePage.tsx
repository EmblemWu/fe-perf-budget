import { Link } from 'react-router-dom'

const userPaths = [
  {
    title: 'Path A: Discover and Save',
    steps: 'Browse catalog -> open detail -> add to favorites',
  },
  {
    title: 'Path B: Manage and Verify',
    steps: 'Open favorites -> review items -> remove/clear',
  },
]

export function HomePage() {
  return (
    <section className="stack-lg">
      <div className="hero">
        <h1>Frontend Performance Governance Console</h1>
        <p>
          Resume-grade delivery template: product workflow, observability, and budget gates in one
          project.
        </p>
        <div className="actions-row">
          <Link to="/components" className="button-link">
            Browse Catalog
          </Link>
          <Link to="/favorites" className="button-link secondary-link">
            Manage Favorites
          </Link>
        </div>
      </div>

      <section className="panel">
        <h2>Two End-to-End User Paths</h2>
        <ul className="result-list">
          {userPaths.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>: {item.steps}
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
