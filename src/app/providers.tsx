import type { PropsWithChildren } from 'react'
import { FavoritesProvider } from '../features/favorites/context'

export function AppProviders({ children }: PropsWithChildren) {
  return <FavoritesProvider>{children}</FavoritesProvider>
}
