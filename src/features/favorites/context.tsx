import { useMemo, useState, type PropsWithChildren } from 'react'
import { FavoritesContext, type FavoritesContextValue } from './context-value'
import { persistFavoriteIds, readFavoriteIds, toggleFavorite } from './store'

export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readFavoriteIds())

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favoriteIds,
      isFavorite: (id) => favoriteIds.includes(id),
      toggle: (id) => {
        setFavoriteIds((prev) => {
          const next = toggleFavorite(prev, id)
          persistFavoriteIds(next)
          return next
        })
      },
      clear: () => {
        persistFavoriteIds([])
        setFavoriteIds([])
      },
    }),
    [favoriteIds],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
