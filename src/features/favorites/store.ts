const STORAGE_KEY = 'perf-budget-favorites'

export function readFavoriteIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function persistFavoriteIds(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage failures and keep in-memory state only.
  }
}

export function toggleFavorite(ids: string[], targetId: string) {
  if (ids.includes(targetId)) {
    return ids.filter((id) => id !== targetId)
  }
  return [...ids, targetId]
}
