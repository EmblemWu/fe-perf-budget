import type { PerfComponent } from './types'

export const perfComponents: PerfComponent[] = [
  {
    id: 'bundle-split',
    name: 'Bundle Split Strategy',
    category: 'Network',
    description: 'Route-level code splitting and dependency grouping for faster first load.',
    impact: 'high',
    tags: ['vite', 'rollup', 'cache'],
    imageUrl:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
    checklist: ['Analyze chunks monthly', 'Keep entry stable', 'Review duplicated deps'],
  },
  {
    id: 'render-budget',
    name: 'Render Cost Budget',
    category: 'Rendering',
    description: 'Protect interaction responsiveness by setting render-time boundaries.',
    impact: 'high',
    tags: ['INP', 'React Profiler', 'memo'],
    imageUrl:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80',
    checklist: ['Track expensive updates', 'Memoize stable trees', 'Avoid sync loops in events'],
  },
  {
    id: 'fallback-guard',
    name: 'Fallback Guardrails',
    category: 'Stability',
    description: 'Define empty/error/retry UX for every async module and asset loading.',
    impact: 'medium',
    tags: ['error boundary', 'retry', 'resilience'],
    imageUrl: 'https://invalid-domain.example/fallback-image.jpg',
    checklist: ['Global error boundary', 'Module retry', 'Asset fallback placeholder'],
  },
  {
    id: 'vitals-observer',
    name: 'Vitals Observer',
    category: 'Observability',
    description: 'Collect vitals in browser and align them with CI performance gates.',
    impact: 'high',
    tags: ['LCP', 'CLS', 'INP'],
    imageUrl:
      'https://images.unsplash.com/photo-1551281044-8b2d7f7f5f4b?auto=format&fit=crop&w=1200&q=80',
    checklist: ['Store runs as artifacts', 'Alert on regression', 'Review trend weekly'],
  },
]
