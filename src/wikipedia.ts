export type WikiSummary = {
  title: string
  description?: string
  extract: string
  pageUrl: string
  isAmbiguous: boolean
}

type WikiSummaryResponse = {
  type: string
  title: string
  description?: string
  extract: string
  content_urls: { desktop: { page: string } }
}

export async function fetchSummary(topic: string): Promise<WikiSummary | null> {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`
  const response = await fetch(url)

  if (response.status === 404) return null
  if (!response.ok) throw new Error(`Wikipedia returned ${response.status}`)

  const data: WikiSummaryResponse = await response.json()
  return {
    title: data.title,
    description: data.description,
    extract: data.extract,
    pageUrl: data.content_urls.desktop.page,
    isAmbiguous: data.type === 'disambiguation', 
  }
}