import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout'
import { HomePage } from '../pages/HomePage'

const CatalogPage = lazy(() =>
  import('../pages/CatalogPage').then((mod) => ({ default: mod.CatalogPage })),
)
const ComponentDetailPage = lazy(() =>
  import('../pages/ComponentDetailPage').then((mod) => ({ default: mod.ComponentDetailPage })),
)
const FavoritesPage = lazy(() =>
  import('../pages/FavoritesPage').then((mod) => ({ default: mod.FavoritesPage })),
)
const DemoPage = lazy(() => import('../pages/DemoPage').then((mod) => ({ default: mod.DemoPage })))
const ReportsPage = lazy(() =>
  import('../pages/ReportsPage').then((mod) => ({ default: mod.ReportsPage })),
)
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
)

function withSuspense(node: ReactNode) {
  return <Suspense fallback={<p>Loading route module...</p>}>{node}</Suspense>
}

export const appRouter = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: '/components', element: withSuspense(<CatalogPage />) },
        { path: '/components/:componentId', element: withSuspense(<ComponentDetailPage />) },
        { path: '/favorites', element: withSuspense(<FavoritesPage />) },
        { path: '/demo', element: withSuspense(<DemoPage />) },
        { path: '/reports', element: withSuspense(<ReportsPage />) },
        { path: '*', element: withSuspense(<NotFoundPage />) },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
)
