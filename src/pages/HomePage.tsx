import { Link } from 'react-router-dom'
import { clientBudget } from '../lib/budget/client-budget'
import { StatCard } from '../ui/StatCard'

export function HomePage() {
  return (
    <section className="stack-lg">
      <div className="hero">
        <h1>Performance Budget System Template</h1>
        <p>
          React + TypeScript demo project that includes budget checks for bundle size and Web Vitals
          in CI.
        </p>
        <Link to="/demo" className="button-link">
          Open Demo Page
        </Link>
      </div>

      <div className="card-grid">
        <StatCard
          title="Bundle Budget"
          value={clientBudget.bundle.totalGzipBytes}
          hint={`main entry <= ${clientBudget.bundle.mainEntryBytes}`}
        />
        <StatCard
          title="LCP Budget"
          value={clientBudget.vitals.LCP}
          hint={`CLS <= ${clientBudget.vitals.CLS}, INP <= ${clientBudget.vitals.INP}`}
        />
      </div>
    </section>
  )
}
