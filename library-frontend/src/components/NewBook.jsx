import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { ADD_BOOK } from '../queries'

const NewBook = (props) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [published, setPublished] = useState('')
  const [genre, setGenre] = useState('')
  const [genres, setGenres] = useState([])
  const [addBook, { error }] = useMutation(ADD_BOOK, {
    refetchQueries: ['AllAuthors', 'AllBooks', 'AllGenres'],
  })

  if (!props.show) {
    return null
  }

  const submit = async (event) => {
    event.preventDefault()

    try {
      await addBook({ variables: { title, author, published: Number(published), genres } })
    } catch {
      return
    }

    setTitle('')
    setPublished('')
    setAuthor('')
    setGenres([])
    setGenre('')
  }

  const addGenre = () => {
    if (!genre.trim()) return
    setGenres(genres.concat(genre.trim()))
    setGenre('')
  }

  return (
    <div>
      <form onSubmit={submit}>
        <div>
          <label htmlFor="book-title">title</label>
          <input
            id="book-title"
            required
            value={title}
            onChange={({ target }) => setTitle(target.value)}
          />
        </div>
        <div>
          <label htmlFor="book-author">author</label>
          <input
            id="book-author"
            required
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          />
        </div>
        <div>
          <label htmlFor="book-published">published</label>
          <input
            id="book-published"
            required
            type="number"
            value={published}
            onChange={({ target }) => setPublished(target.value)}
          />
        </div>
        <div>
          <label htmlFor="book-genre">genre</label>
          <input
            id="book-genre"
            value={genre}
            onChange={({ target }) => setGenre(target.value)}
          />
          <button onClick={addGenre} type="button">
            add genre
          </button>
        </div>
        <div>genres: {genres.join(' ')}</div>
        <button type="submit">create book</button>
        {error && <p>Could not add book: {error.message}</p>}
      </form>
    </div>
  )
}

export default NewBook
