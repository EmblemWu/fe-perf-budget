import { brotliCompressSync, gzipSync } from 'node:zlib'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { budgetConfig, withForceFail } from './budget-config.mjs'
import { printSummary, writeJsonReport } from './report-utils.mjs'

const distAssetsDir = path.resolve('dist/assets')
const reportPath = path.resolve('artifacts/reports/bundle-budget.json')

const assets = await readdir(distAssetsDir)
const targetFiles = assets.filter((name) => /\.(js|css)$/.test(name))

if (targetFiles.length === 0) {
  throw new Error('No JS/CSS assets found in dist/assets. Did you run pnpm build first?')
}

const fileStats = []
for (const fileName of targetFiles) {
  const absPath = path.join(distAssetsDir, fileName)
  const buffer = await readFile(absPath)
  fileStats.push({
    fileName,
    bytes: buffer.byteLength,
    gzipBytes: gzipSync(buffer).byteLength,
    brotliBytes: brotliCompressSync(buffer).byteLength,
    isEntryCandidate: fileName.endsWith('.js'),
  })
}

const totalBytes = fileStats.reduce((sum, item) => sum + item.bytes, 0)
const totalGzipBytes = fileStats.reduce((sum, item) => sum + item.gzipBytes, 0)
const totalBrotliBytes = fileStats.reduce((sum, item) => sum + item.brotliBytes, 0)
const entryBytes = fileStats
  .filter((item) => item.isEntryCandidate)
  .sort((a, b) => b.bytes - a.bytes)[0]?.bytes

if (!entryBytes) {
  throw new Error('Cannot find entry JS file in dist/assets.')
}

const { thresholds } = budgetConfig.bundle
const checks = {
  totalBytes,
  entryBytes,
  totalGzipBytes,
  totalBrotliBytes,
}

const failed = Object.entries(checks)
  .filter(([key, value]) => value > thresholds[key])
  .map(([key]) => key)

let result = {
  kind: 'bundle-budget',
  stage: budgetConfig.bundle.stage,
  pass: failed.length === 0,
  generatedAt: new Date().toISOString(),
  thresholds,
  checks,
  failed,
  files: fileStats.sort((a, b) => b.bytes - a.bytes),
}

result = withForceFail(result, 'BUNDLE_BUDGET_FORCE_FAIL', 'BUNDLE_BUDGET_FORCE_FAIL')

await writeJsonReport(reportPath, result)

printSummary('Bundle Budget', [
  `pass: ${result.pass}`,
  `totalBytes: ${totalBytes} / ${thresholds.totalBytes}`,
  `entryBytes: ${entryBytes} / ${thresholds.entryBytes}`,
  `totalGzipBytes: ${totalGzipBytes} / ${thresholds.totalGzipBytes}`,
  `totalBrotliBytes: ${totalBrotliBytes} / ${thresholds.totalBrotliBytes}`,
  `report: ${path.relative(process.cwd(), reportPath)}`,
  result.forceFail ? 'forceFail: true' : 'forceFail: false',
])

if (!result.pass) {
  console.error('\nBundle budget check failed.')
  process.exit(1)
}
