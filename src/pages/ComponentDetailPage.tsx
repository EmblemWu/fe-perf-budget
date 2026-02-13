import { useCallback } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { fetchCatalogItem } from '../features/catalog/api'
import { useFavorites } from '../features/favorites/use-favorites'
import { useAsyncResource } from '../lib/async/useAsyncResource'
import { AsyncFeedback } from '../ui/feedback/AsyncFeedback'
import { ImageWithFallback } from '../ui/ImageWithFallback'

export function ComponentDetailPage() {
  const [params] = useSearchParams()
  const shouldFail = params.get('fail') === '1'
  const { componentId = '' } = useParams()
  const { isFavorite, toggle } = useFavorites()

  const loader = useCallback(
    () => fetchCatalogItem(componentId, { fail: shouldFail }),
    [componentId, shouldFail],
  )

  const { status, data, error, retry } = useAsyncResource(loader)

  if (status === 'loading' || status === 'idle') {
    return <AsyncFeedback title="Loading Detail" message="Fetching component detail..." />
  }

  if (status === 'error' || !data) {
    return (
      <AsyncFeedback
        title="Detail Failed"
        message={error ?? 'Component does not exist'}
        actionLabel="Retry"
        onAction={retry}
      />
    )
  }

  return (
    <section className="stack-lg" data-testid="component-detail-page">
      <Link to="/components">Back to Catalog</Link>
      <h2>{data.name}</h2>
      <ImageWithFallback src={data.imageUrl} alt={data.name} className="detail-image" />
      <p>{data.description}</p>
      <p>
        <strong>Impact:</strong> {data.impact}
      </p>
      <p>
        <strong>Tags:</strong> {data.tags.join(', ')}
      </p>

      <section className="panel">
        <h3>Execution Checklist</h3>
        <ul className="result-list">
          {data.checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="actions-row">
        <button type="button" onClick={() => toggle(data.id)} data-testid="detail-favorite-btn">
          {isFavorite(data.id) ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
        <Link to="/favorites" className="button-link secondary-link">
          Go to Favorites
        </Link>
      </div>
    </section>
  )
}
