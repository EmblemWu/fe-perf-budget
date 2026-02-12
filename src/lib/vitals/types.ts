export type VitalsMetricName = 'CLS' | 'INP' | 'LCP'

export type VitalsMetric = {
  name: VitalsMetricName
  value: number
  rating: 'good' | 'needs-improvement' | 'poor'
  delta: number
  id: string
  navigationType: string
}

declare global {
  interface Window {
    __PERF_VITALS__?: VitalsMetric[]
  }
}
