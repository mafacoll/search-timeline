export type Source = {
  title: string
  url: string
}

export type TimelineEvent = {
  id: string
  date: string
  title: string
  description: string
  source: Source
}