import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { appRouter } from '../src/app/router'

test('renders home page heading', async () => {
  const router = createMemoryRouter(appRouter.routes, {
    initialEntries: ['/'],
  })

  render(<RouterProvider router={router} />)

  expect(
    await screen.findByRole('heading', { name: /frontend performance governance console/i }),
  ).toBeInTheDocument()
})
