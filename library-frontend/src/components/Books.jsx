import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS, ALL_GENRES } from '../queries'

const Books = (props) => {
  const [genre, setGenre] = useState(null)
  const { data, loading, error } = useQuery(ALL_BOOKS, { variables: { genre } })
  const { data: genreData } = useQuery(ALL_GENRES)

  if (!props.show) {
    return null
  }

  if (loading) return <p>Loading books...</p>
  if (error) return <p>Could not load books: {error.message}</p>
  const books = data?.allBooks || []
  const genres = [...new Set((genreData?.allBooks || []).flatMap((book) => book.genres))].sort()

  return (
    <div>
      <h2>books</h2>
      {genre && <p><span>in genre</span> <strong>{genre}</strong></p>}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {genres.map((item) => (
          <button key={item} onClick={() => setGenre(item)}>{item}</button>
        ))}
        <button onClick={() => setGenre(null)}>all genres</button>
      </div>
    </div>
  )
}

export default Books
