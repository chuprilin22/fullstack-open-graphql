import { useState } from 'react'
import { useApolloClient } from '@apollo/client/react'
import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import Login from './components/Login'
import Recommendations from './components/Recommendations'

const App = () => {
  const [page, setPage] = useState('authors')
  const [token, setToken] = useState(() => localStorage.getItem('library-token'))
  const client = useApolloClient()

  const onLogin = async (value) => {
    localStorage.setItem('library-token', value)
    setToken(value)
    await client.resetStore()
    setPage('authors')
  }

  const logout = async () => {
    localStorage.removeItem('library-token')
    setToken(null)
    await client.clearStore()
    setPage('authors')
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        {token ? (
          <>
            <button onClick={() => setPage('add')}>add book</button>
            <button onClick={() => setPage('recommend')}>recommend</button>
            <button onClick={logout}>logout</button>
          </>
        ) : <button onClick={() => setPage('login')}>login</button>}
      </div>

      <Authors show={page === 'authors'} loggedIn={Boolean(token)} />

      <Books show={page === 'books'} />

      <NewBook show={page === 'add' && Boolean(token)} />
      {page === 'login' && <Login onLogin={onLogin} />}
      {page === 'recommend' && token && <Recommendations />}
    </div>
  )
}

export default App
