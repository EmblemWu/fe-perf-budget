import { expect, test } from '@playwright/test'

test('key user path: catalog -> detail -> favorites manage', async ({ page }) => {
  await page.goto('/components')

  await expect(page.getByTestId('catalog-page')).toBeVisible()
  await page.getByRole('link', { name: 'View Detail' }).first().click()

  await expect(page.getByTestId('component-detail-page')).toBeVisible()
  await page.getByTestId('detail-favorite-btn').click()
  await page.getByRole('link', { name: 'Go to Favorites' }).click()

  await expect(page.getByTestId('favorites-page')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Remove' }).first()).toBeVisible()

  await page.getByRole('button', { name: 'Clear All' }).click()
  await expect(page.getByRole('heading', { name: 'Favorites Empty' })).toBeVisible()
})
