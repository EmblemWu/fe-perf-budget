import { Link } from 'react-router-dom'
import { perfComponents } from '../features/catalog/mock-data'
import { useFavorites } from '../features/favorites/use-favorites'
import { AsyncFeedback } from '../ui/feedback/AsyncFeedback'

export function FavoritesPage() {
  const { favoriteIds, toggle, clear } = useFavorites()

  const favorites = perfComponents.filter((item) => favoriteIds.includes(item.id))

  if (favorites.length === 0) {
    return (
      <AsyncFeedback
        title="Favorites Empty"
        message="No saved governance components yet. Add items from catalog."
      />
    )
  }

  return (
    <section className="stack-lg" data-testid="favorites-page">
      <header className="actions-row">
        <h2>Favorites Management</h2>
        <button type="button" onClick={clear}>
          Clear All
        </button>
      </header>

      <div className="catalog-grid">
        {favorites.map((item) => (
          <article key={item.id} className="catalog-card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="actions-row">
              <Link to={`/components/${item.id}`} className="button-link">
                Open Detail
              </Link>
              <button type="button" onClick={() => toggle(item.id)}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
