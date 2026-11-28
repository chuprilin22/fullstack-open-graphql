import { useState } from 'react'
import { useMutation, useQuery } from '@apollo/client/react'
import { ALL_AUTHORS, EDIT_AUTHOR } from '../queries'

const Authors = (props) => {
  const [name, setName] = useState('')
  const [born, setBorn] = useState('')
  const { data, loading, error } = useQuery(ALL_AUTHORS)
  const [editAuthor, { error: editError }] = useMutation(EDIT_AUTHOR, {
    refetchQueries: ['AllAuthors'],
  })

  if (!props.show) {
    return null
  }

  if (loading) return <p>Loading authors...</p>
  if (error) return <p>Could not load authors: {error.message}</p>
  const authors = data?.allAuthors || []

  const submit = async (event) => {
    event.preventDefault()
    if (!name || !born) return
    await editAuthor({ variables: { name, setBornTo: Number(born) } })
    setBorn('')
  }

  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {props.loggedIn && <>
      <h3>Set birthyear</h3>
      <form onSubmit={submit}>
        <label htmlFor="author-name">name</label>
        <select id="author-name" name="name" value={name} onChange={(event) => setName(event.target.value)}>
          <option value="">Select an author</option>
          {authors.map((author) => <option key={author.id} value={author.name}>{author.name}</option>)}
        </select>
        <label htmlFor="author-born">born</label>
        <input id="author-born" type="number" value={born} onChange={(event) => setBorn(event.target.value)} />
        <button type="submit">update author</button>
      </form>
      {editError && <p>Could not update author: {editError.message}</p>}
      </>}
    </div>
  )
}

export default Authors
