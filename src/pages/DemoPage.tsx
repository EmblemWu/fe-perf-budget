import { useMemo, useState } from 'react'
import { Modal } from '../ui/Modal'
import { SearchableList } from '../ui/SearchableList'

const baseItems = [
  'Dashboard chart',
  'Table with virtual list',
  'Search autocomplete',
  'Modal overlay',
  'Toast message',
  'Skeleton placeholders',
  'Pagination control',
  'Multi-step form',
]

function applySlowMode() {
  const search = new URLSearchParams(window.location.search)
  const slowParamEnabled = search.get('slowMode') === '1'
  const envEnabled = import.meta.env.VITE_SLOW_MODE === '1'
  return slowParamEnabled || envEnabled
}

function heavyTask() {
  const start = performance.now()
  let value = 0
  for (let i = 0; i < 75_000_000; i += 1) {
    value += i % 10
  }
  return { ms: Math.round(performance.now() - start), value }
}

function blockMainThread(ms: number) {
  const start = performance.now()
  while (performance.now() - start < ms) {
    // Intentional busy loop for regression simulation in slow mode.
  }
}

export function DemoPage() {
  const slowMode = applySlowMode()
  useState(() => {
    if (slowMode) blockMainThread(2800)
    return 0
  })

  const [isModalOpen, setModalOpen] = useState(false)
  const [counter, setCounter] = useState(0)
  const [heavyCost, setHeavyCost] = useState<number | null>(null)

  const demoItems = useMemo(() => {
    if (!slowMode) return baseItems
    return [...baseItems, ...Array.from({ length: 800 }, (_, index) => `Slow item ${index + 1}`)]
  }, [slowMode])

  const runStress = () => {
    const result = heavyTask()
    setHeavyCost(result.ms)
    setCounter((value) => value + (result.value % 5) + 1)
  }

  return (
    <section className="stack-lg" data-testid="demo-page">
      <header>
        <h2>Interactive Demo</h2>
        <p>Used by Playwright to generate realistic vitals data for budget checks.</p>
      </header>

      <div className="actions-row">
        <button type="button" onClick={() => setCounter((value) => value + 1)}>
          Increment: {counter}
        </button>
        <button type="button" onClick={() => setModalOpen(true)}>
          Open Modal
        </button>
        <button type="button" onClick={runStress} data-testid="stress-btn">
          Trigger Interaction Work
        </button>
      </div>

      {slowMode ? (
        <p className="warning">
          Slow mode enabled for regression simulation (expect worse vitals).
        </p>
      ) : null}

      {heavyCost !== null ? <p>Latest sync task cost: {heavyCost}ms</p> : null}

      <SearchableList items={demoItems} />

      <Modal open={isModalOpen} title="Budget Signal" onClose={() => setModalOpen(false)}>
        <p>Use this modal open/close interaction to create stable user timing events.</p>
      </Modal>
    </section>
  )
}
