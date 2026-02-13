import { createContext } from 'react'

export type FavoritesContextValue = {
  favoriteIds: string[]
  isFavorite: (id: string) => boolean
  toggle: (id: string) => void
  clear: () => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)
