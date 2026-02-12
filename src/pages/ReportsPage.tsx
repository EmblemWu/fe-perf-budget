import { readVitalsSnapshot } from '../lib/vitals/collector'
import { toCompactJson } from '../lib/report/format'

export function ReportsPage() {
  const metrics = readVitalsSnapshot()

  return (
    <section className="stack-lg">
      <header>
        <h2>Client-side Metrics Snapshot</h2>
        <p>
          This page shows the latest in-browser vitals cache. CI reports are generated under
          <code> artifacts/reports/</code>.
        </p>
      </header>

      <pre className="json-view">{toCompactJson(metrics)}</pre>
    </section>
  )
}
