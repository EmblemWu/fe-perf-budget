import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout'
import { DemoPage } from '../pages/DemoPage'
import { HomePage } from '../pages/HomePage'
import { ReportsPage } from '../pages/ReportsPage'

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '/demo', element: <DemoPage /> },
      { path: '/reports', element: <ReportsPage /> },
    ],
  },
])
