import { useMemo, useState } from 'react'

type SearchableListProps = {
  items: string[]
}

export function SearchableList({ items }: SearchableListProps) {
  const [keyword, setKeyword] = useState('')

  const filtered = useMemo(() => {
    const token = keyword.trim().toLowerCase()
    if (!token) return items
    return items.filter((item) => item.toLowerCase().includes(token))
  }, [items, keyword])

  return (
    <section className="panel">
      <h3>Interactive List</h3>
      <input
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Search component"
        aria-label="Search component"
      />
      <ul className="result-list">
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
