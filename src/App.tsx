import { plutoEvents } from './plutoEvents'

function App() {
  return (
    <main>
      <h1>Search Timeline</h1>
      <p>Search a topic and explore its history.</p>

      <ol>
        {plutoEvents.map((event) => (
          <li key={event.id}>
            <time dateTime={event.date}>{event.date}</time>
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <a href={event.source.url}>{event.source.title}</a>
          </li>
        ))}
      </ol>
    </main>
  )
}

export default App
