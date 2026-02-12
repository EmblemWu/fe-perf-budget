import { readFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { budgetConfig, withForceFail } from './budget-config.mjs'
import { printSummary, writeJsonReport } from './report-utils.mjs'

const inputPath = path.resolve('artifacts/vitals/vitals.json')
const reportPath = path.resolve('artifacts/reports/vitals-budget.json')

const raw = await readFile(inputPath, 'utf-8')
const data = JSON.parse(raw)

const attempts = data.attempts ?? []
if (attempts.length === 0) {
  throw new Error('vitals.json has no attempts. Run playwright e2e first.')
}

const metricNames = ['LCP', 'CLS', 'INP']
const worstMetrics = Object.fromEntries(
  metricNames.map((name) => [
    name,
    Math.max(
      ...attempts
        .map((attempt) => Number(attempt.metrics?.[name]))
        .filter((value) => Number.isFinite(value)),
    ),
  ]),
)

const failed = []
for (const metric of metricNames) {
  const threshold =
    budgetConfig.vitals.thresholds[metric] + budgetConfig.vitals.jitterBuffer[metric]
  if (worstMetrics[metric] > threshold) {
    failed.push(metric)
  }
}

let result = {
  kind: 'vitals-budget',
  stage: budgetConfig.vitals.stage,
  pass: failed.length === 0,
  generatedAt: new Date().toISOString(),
  attempts: attempts.length,
  strategy: 'run twice and evaluate worst metrics with jitter buffer',
  thresholds: budgetConfig.vitals.thresholds,
  jitterBuffer: budgetConfig.vitals.jitterBuffer,
  worstMetrics,
  failed,
}

result = withForceFail(result, 'VITALS_BUDGET_FORCE_FAIL', 'VITALS_BUDGET_FORCE_FAIL')

await writeJsonReport(reportPath, result)

printSummary('Vitals Budget', [
  `pass: ${result.pass}`,
  `attempts: ${attempts.length}`,
  `LCP: ${worstMetrics.LCP} / ${budgetConfig.vitals.thresholds.LCP} (+${budgetConfig.vitals.jitterBuffer.LCP})`,
  `CLS: ${worstMetrics.CLS} / ${budgetConfig.vitals.thresholds.CLS} (+${budgetConfig.vitals.jitterBuffer.CLS})`,
  `INP: ${worstMetrics.INP} / ${budgetConfig.vitals.thresholds.INP} (+${budgetConfig.vitals.jitterBuffer.INP})`,
  `report: ${path.relative(process.cwd(), reportPath)}`,
  result.forceFail ? 'forceFail: true' : 'forceFail: false',
])

if (!result.pass) {
  console.error('\nVitals budget check failed.')
  process.exit(1)
}
