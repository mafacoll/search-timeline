import { useState } from 'react'
import type { FormEvent } from 'react'

type SearchFormProps = {
  onSearch: (query: string) => void
}

function SearchForm({ onSearch }: SearchFormProps) {
  const [text, setText] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed) onSearch(trimmed)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="search">Topic</label>
      <input
        id="search"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="e.g. Pluto"
      />
      <button type="submit">Search</button>
    </form>
  )
}

export default SearchForm