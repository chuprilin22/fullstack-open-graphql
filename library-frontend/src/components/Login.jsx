import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { LOGIN } from '../queries'

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [login, { error }] = useMutation(LOGIN)

  const submit = async (event) => {
    event.preventDefault()
    try {
      const result = await login({ variables: { username, password } })
      onLogin(result.data.login.value)
    } catch {
      // The mutation error is shown below.
    }
  }

  return (
    <div>
      <h2>login</h2>
      <form onSubmit={submit}>
        <label htmlFor="login-username">username</label>
        <input id="login-username" value={username} onChange={(event) => setUsername(event.target.value)} />
        <label htmlFor="login-password">password</label>
        <input id="login-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <button type="submit">login</button>
      </form>
      {error && <p>Login failed: {error.message}</p>}
    </div>
  )
}

export default Login
