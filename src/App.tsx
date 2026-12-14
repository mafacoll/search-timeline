import { useState } from 'react'
import SearchForm from './SearchForm'
import { fetchSummary } from './wikipedia'
import type { WikiSummary } from './wikipedia'

type Status = 'idle' | 'loading' | 'success' | 'ambiguous' | 'not-found' | 'error'

function App() {
  const [status, setStatus] = useState<Status>('idle')
  const [summary, setSummary] = useState<WikiSummary | null>(null)

  async function handleSearch(query: string) {
    setStatus('loading')
    try {
      const result = await fetchSummary(query)
      setSummary(result)
      if (!result) setStatus('not-found')
      else if (result.isAmbiguous) setStatus('ambiguous')
      else setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main>
      <h1>Search Timeline</h1>
      <p>Search a topic and explore its history.</p>

      <SearchForm onSearch={handleSearch} />

      {status === 'idle' && <p>Try searching for "Pluto".</p>}
      {status === 'loading' && <p>Loading…</p>}
      {status === 'not-found' && <p>No article found for that topic.</p>}
      {status === 'error' && <p>Something went wrong. Please try again.</p>}
      {status === 'ambiguous' && <p>"{summary?.title}" can mean several things. Try a more specific search, like "Mercury (planet)" or "Mercury (element)".</p>}

      {status === 'success' && summary && (
        <article>
          <h2>{summary.title}</h2>
          {summary.description && <p><em>{summary.description}</em></p>}
          <p>{summary.extract}</p>
          <a href={summary.pageUrl}>Source: Wikipedia</a>
        </article>
      )}
    </main>
  )
}

export default App