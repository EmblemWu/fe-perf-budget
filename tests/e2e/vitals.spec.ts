import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { test, expect } from '@playwright/test'

type MetricMap = {
  CLS: number
  INP: number
  LCP: number
}

const attempts = 2
const outputPath = path.resolve('artifacts/vitals/vitals.json')

test('collect web vitals for budget gate', async ({ page }) => {
  const snapshots: Array<{ attempt: number; metrics: MetricMap }> = []
  const useSlowMode = process.env.SLOW_MODE === '1'

  for (let i = 0; i < attempts; i += 1) {
    await page.goto(`/demo${useSlowMode ? '?slowMode=1' : ''}`)
    await page.waitForLoadState('networkidle')
    await page.getByTestId('stress-btn').click()
    await page.waitForTimeout(1500)

    const metrics = await page.evaluate(() => {
      const values = ((globalThis as { __PERF_VITALS__?: Array<{ name: string; value: number }> })
        .__PERF_VITALS__ ?? []) as Array<{ name: string; value: number }>
      const metricMap = Object.fromEntries(values.map((item) => [item.name, item.value])) as {
        CLS?: number
        INP?: number
        LCP?: number
      }
      const perf = performance as unknown as {
        getEntriesByType(type: string): Array<Record<string, unknown>>
      }
      const fallbackLcp = Number(
        perf.getEntriesByType('largest-contentful-paint').at(-1)?.startTime ?? 0,
      )
      const fallbackCls = perf
        .getEntriesByType('layout-shift')
        .reduce((sum: number, entry: Record<string, unknown>) => {
          const hadRecentInput = Boolean(entry.hadRecentInput)
          if (hadRecentInput) return sum
          return sum + Number(entry.value ?? 0)
        }, 0)
      const fallbackInp = perf
        .getEntriesByType('event')
        .reduce(
          (max: number, entry: Record<string, unknown>) =>
            Math.max(max, Number(entry.duration ?? 0)),
          0,
        )
      return {
        CLS: Number((metricMap.CLS ?? fallbackCls ?? 0).toFixed(4)),
        INP: Number((metricMap.INP ?? fallbackInp ?? 0).toFixed(2)),
        LCP: Number((metricMap.LCP ?? fallbackLcp ?? 0).toFixed(2)),
      }
    })

    snapshots.push({ attempt: i + 1, metrics })
  }

  await mkdir(path.dirname(outputPath), { recursive: true })
  await writeFile(
    outputPath,
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        attempts: snapshots,
      },
      null,
      2,
    )}\n`,
  )

  const last = snapshots.at(-1)?.metrics
  expect(last?.LCP).toBeGreaterThan(0)
  expect(typeof last?.INP).toBe('number')
  expect(typeof last?.CLS).toBe('number')
})
