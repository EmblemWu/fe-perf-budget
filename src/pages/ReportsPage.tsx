import { Link } from 'react-router-dom'
import { clientBudget } from '../lib/budget/client-budget'
import { readVitalsSnapshot } from '../lib/vitals/collector'
import { toCompactJson } from '../lib/report/format'

export function ReportsPage() {
  const metrics = readVitalsSnapshot()

  return (
    <section className="stack-lg">
      <header>
        <h2>Governance Reports</h2>
        <p>
          For full evidence check generated files under <code>artifacts/reports</code> after running
          budget scripts.
        </p>
      </header>

      <section className="panel">
        <h3>Current Budget Targets</h3>
        <ul className="result-list">
          <li>Bundle total(gzip): {clientBudget.bundle.totalGzipBytes}</li>
          <li>Main entry: {clientBudget.bundle.mainEntryBytes}</li>
          <li>LCP: {clientBudget.vitals.LCP}</li>
          <li>CLS: {clientBudget.vitals.CLS}</li>
          <li>INP: {clientBudget.vitals.INP}</li>
        </ul>
      </section>

      <section className="panel">
        <h3>In-browser vitals snapshot</h3>
        <pre className="json-view">{toCompactJson(metrics)}</pre>
      </section>

      <div className="actions-row">
        <Link className="button-link" to="/demo">
          Run Vitals Demo Interaction
        </Link>
      </div>
    </section>
  )
}
