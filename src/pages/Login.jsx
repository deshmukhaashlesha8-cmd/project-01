import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setMessage('Please fill in both boxes')
      return
    }
    setMessage('Real login arrives in the next step ✦')
  }

  return (
    <main className="login">
      <Link to="/" className="logo">p-01</Link>
      <h1>welcome back</h1>
      <form className="add-form" onSubmit={handleSubmit}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" aria-label="Password" />
        {message && <p className="error">{message}</p>}
        <button className="btn" type="submit">log in</button>
      </form>
      <Link to="/">← back to overview</Link>
    </main>
  )
}