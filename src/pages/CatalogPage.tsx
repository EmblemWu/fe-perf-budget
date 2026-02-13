import { useCallback, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchCatalog } from '../features/catalog/api'
import type { PerfComponent } from '../features/catalog/types'
import { useFavorites } from '../features/favorites/use-favorites'
import { useAsyncResource } from '../lib/async/useAsyncResource'
import { AsyncFeedback } from '../ui/feedback/AsyncFeedback'
import { ImageWithFallback } from '../ui/ImageWithFallback'

export function CatalogPage() {
  const [params] = useSearchParams()
  const [keyword, setKeyword] = useState('')
  const { isFavorite, toggle } = useFavorites()

  const shouldFail = params.get('fail') === '1'
  const shouldEmpty = params.get('empty') === '1'

  const loader = useCallback(
    () => fetchCatalog({ fail: shouldFail, empty: shouldEmpty }),
    [shouldFail, shouldEmpty],
  )

  const { status, data, error, retry } = useAsyncResource(loader)

  const filtered = useMemo<PerfComponent[]>(() => {
    const list = data ?? []
    const token = keyword.trim().toLowerCase()
    if (!token) return list
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(token) ||
        item.tags.join(' ').toLowerCase().includes(token) ||
        item.category.toLowerCase().includes(token),
    )
  }, [data, keyword])

  if (status === 'loading' || status === 'idle') {
    return (
      <AsyncFeedback
        title="Loading Catalog"
        message="Preparing performance governance components..."
      />
    )
  }

  if (status === 'error') {
    return (
      <AsyncFeedback
        title="Catalog Failed"
        message={error ?? 'Unknown request failure'}
        actionLabel="Retry"
        onAction={retry}
      />
    )
  }

  if (filtered.length === 0) {
    return (
      <section className="stack-lg">
        <h2>Component Catalog</h2>
        <input
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Search components"
          aria-label="Search components"
        />
        <AsyncFeedback
          title="No Data"
          message="No components match current filters. Clear keyword or switch query params."
          actionLabel="Reload"
          onAction={retry}
        />
      </section>
    )
  }

  return (
    <section className="stack-lg" data-testid="catalog-page">
      <header>
        <h2>Component Catalog</h2>
        <p>List page with loading/empty/error/retry and favorite actions.</p>
      </header>

      <input
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Search by name/tag/category"
        aria-label="Search components"
      />

      <div className="catalog-grid">
        {filtered.map((item) => (
          <article key={item.id} className="catalog-card">
            <ImageWithFallback src={item.imageUrl} alt={item.name} className="catalog-image" />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p className="stat-hint">{item.category}</p>
            <div className="actions-row">
              <Link className="button-link" to={`/components/${item.id}`}>
                View Detail
              </Link>
              <button type="button" onClick={() => toggle(item.id)}>
                {isFavorite(item.id) ? 'Unfavorite' : 'Favorite'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
