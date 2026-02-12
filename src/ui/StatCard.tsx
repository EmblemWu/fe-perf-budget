import type { PropsWithChildren } from 'react'

type StatCardProps = PropsWithChildren<{
  title: string
  value: string
  hint: string
}>

export function StatCard({ title, value, hint, children }: StatCardProps) {
  return (
    <article className="stat-card">
      <p className="stat-title">{title}</p>
      <strong className="stat-value">{value}</strong>
      <p className="stat-hint">{hint}</p>
      {children}
    </article>
  )
}
