import { perfComponents } from './mock-data'
import type { PerfComponent } from './types'

type QueryOptions = {
  fail?: boolean
  empty?: boolean
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchCatalog(options: QueryOptions = {}): Promise<PerfComponent[]> {
  await wait(220)
  if (options.fail) {
    throw new Error('Catalog request failed. Please retry.')
  }
  if (options.empty) {
    return []
  }
  return perfComponents
}

export async function fetchCatalogItem(
  componentId: string,
  options: Pick<QueryOptions, 'fail'> = {},
): Promise<PerfComponent> {
  await wait(180)
  if (options.fail) {
    throw new Error('Detail request failed. Please retry.')
  }

  const item = perfComponents.find((component) => component.id === componentId)
  if (!item) {
    throw new Error('Component not found.')
  }

  return item
}
