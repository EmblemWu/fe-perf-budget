import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const bundleReportPath = path.resolve('artifacts/reports/bundle-budget.json')
const vitalsReportPath = path.resolve('artifacts/reports/vitals-budget.json')
const outputPath = path.resolve('artifacts/reports/summary.md')

async function safeRead(filePath) {
  try {
    const text = await readFile(filePath, 'utf-8')
    return JSON.parse(text)
  } catch {
    return null
  }
}

const bundle = await safeRead(bundleReportPath)
const vitals = await safeRead(vitalsReportPath)

const lines = ['# Performance Budget Summary', '', `Generated: ${new Date().toISOString()}`, '']

if (bundle) {
  lines.push('## Bundle Budget', '')
  lines.push(`- pass: ${bundle.pass}`)
  lines.push(`- totalBytes: ${bundle.checks.totalBytes} / ${bundle.thresholds.totalBytes}`)
  lines.push(`- entryBytes: ${bundle.checks.entryBytes} / ${bundle.thresholds.entryBytes}`)
  lines.push(
    `- totalGzipBytes: ${bundle.checks.totalGzipBytes} / ${bundle.thresholds.totalGzipBytes}`,
  )
  lines.push(
    `- totalBrotliBytes: ${bundle.checks.totalBrotliBytes} / ${bundle.thresholds.totalBrotliBytes}`,
  )
  lines.push(`- failed: ${bundle.failed.join(', ') || 'none'}`, '')
}

if (vitals) {
  lines.push('## Vitals Budget', '')
  lines.push(`- pass: ${vitals.pass}`)
  lines.push(`- attempts: ${vitals.attempts}`)
  lines.push(
    `- LCP: ${vitals.worstMetrics.LCP} / ${vitals.thresholds.LCP} (+${vitals.jitterBuffer.LCP})`,
  )
  lines.push(
    `- CLS: ${vitals.worstMetrics.CLS} / ${vitals.thresholds.CLS} (+${vitals.jitterBuffer.CLS})`,
  )
  lines.push(
    `- INP: ${vitals.worstMetrics.INP} / ${vitals.thresholds.INP} (+${vitals.jitterBuffer.INP})`,
  )
  lines.push(`- failed: ${vitals.failed.join(', ') || 'none'}`, '')
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${lines.join('\n')}\n`, 'utf-8')
console.log(`Summary report generated at ${path.relative(process.cwd(), outputPath)}`)
