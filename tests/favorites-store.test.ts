import { toggleFavorite } from '../src/features/favorites/store'

describe('toggleFavorite', () => {
  test('adds and removes favorite id', () => {
    const first = toggleFavorite([], 'bundle-split')
    expect(first).toEqual(['bundle-split'])

    const second = toggleFavorite(first, 'bundle-split')
    expect(second).toEqual([])
  })
})
