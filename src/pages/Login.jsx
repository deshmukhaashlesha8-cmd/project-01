import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setMessage('Please fill in both boxes')
      return
    }
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (error) {
      setMessage('Email or password is not right')
      return
    }
    navigate('/app')
  }

  return (
    <main className="login">
      <Link to="/" className="logo">p-01</Link>
      <h1>welcome back</h1>
      <form className="add-form" onSubmit={handleSubmit}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" aria-label="Password" />
        {message && <p className="error">{message}</p>}
        <button className="btn" type="submit" disabled={busy}>{busy ? 'logging in…' : 'log in'}</button>
      </form>
      <p>New here? <Link to="/signup">make your universe</Link></p>
      <Link to="/">← back to overview</Link>
    </main>
  )
}