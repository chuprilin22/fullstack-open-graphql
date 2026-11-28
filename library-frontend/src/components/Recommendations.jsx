import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS, ME } from '../queries'

const Recommendations = () => {
  const { data: userData, loading: userLoading } = useQuery(ME)
  const genre = userData?.me?.favoriteGenre
  const { data: bookData, loading: booksLoading } = useQuery(ALL_BOOKS, {
    variables: { genre },
    skip: !genre,
  })

  if (userLoading || booksLoading) return <p>Loading recommendations...</p>
  if (!genre) return <p>Log in to see recommendations.</p>

  return (
    <div>
      <h2>recommendations</h2>
      <p>books in your favorite genre <span>{genre}</span></p>
      <table><tbody>
        <tr><th>title</th><th>author</th><th>published</th></tr>
        {(bookData?.allBooks || []).map((book) => (
          <tr key={book.id}><td>{book.title}</td><td>{book.author.name}</td><td>{book.published}</td></tr>
        ))}
      </tbody></table>
    </div>
  )
}

export default Recommendations
