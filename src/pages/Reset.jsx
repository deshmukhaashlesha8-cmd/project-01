import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import useSession from '../hooks/useSession'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'

export default function Reset() {
  const { session, loading } = useSession()
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    if (password.length < 6) {
      setMessage('Use at least 6 characters')
      return
    }
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (error) {
      setMessage(error.message || 'Could not save the new password')
      return
    }
    navigate('/app')
  }

  return (
    <main className="auth">
      <div className="auth-mode"><ThemeToggle /></div>
      <div className="auth-card">
        <Link to="/" className="logo auth-logo"><Logo size={34} />p-01</Link>
        <h1>new password</h1>
        {loading ? (
          <p className="auth-sub">loading…</p>
        ) : !session ? (
          <>
            <p className="auth-sub">This link has expired or was already used.</p>
            <p className="auth-alt"><Link to="/forgot">ask for a new link</Link></p>
          </>
        ) : (
          <form className="auth-form" onSubmit={submit}>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" aria-label="New password" autoComplete="new-password" />
            {message && <p className="error">{message}</p>}
            <button className="btn" type="submit" disabled={busy}>{busy ? 'saving…' : 'save new password'}</button>
          </form>
        )}
      </div>
    </main>
  )
}
