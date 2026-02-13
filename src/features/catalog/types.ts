export type PerfComponent = {
  id: string
  name: string
  category: 'Rendering' | 'Network' | 'Stability' | 'Observability'
  description: string
  impact: 'low' | 'medium' | 'high'
  tags: string[]
  imageUrl: string
  checklist: string[]
}
