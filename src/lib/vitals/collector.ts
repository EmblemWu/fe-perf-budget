import { onCLS, onINP, onLCP } from 'web-vitals'
import type { Metric } from 'web-vitals'
import type { VitalsMetric } from './types'

const tracked = new Set(['CLS', 'INP', 'LCP'])

function upsertMetric(metric: Metric) {
  if (!tracked.has(metric.name)) return

  const next: VitalsMetric = {
    name: metric.name as VitalsMetric['name'],
    value: Number(metric.value.toFixed(metric.name === 'CLS' ? 4 : 2)),
    rating: metric.rating,
    delta: Number(metric.delta.toFixed(2)),
    id: metric.id,
    navigationType: metric.navigationType,
  }

  const current = window.__PERF_VITALS__ ?? []
  const updated = [...current.filter((item) => item.name !== next.name), next]
  window.__PERF_VITALS__ = updated
}

export function readVitalsSnapshot() {
  return window.__PERF_VITALS__ ?? []
}

export function initVitalsCollection() {
  if (typeof window === 'undefined') return
  onCLS(upsertMetric)
  onLCP(upsertMetric)
  onINP(upsertMetric)
}
