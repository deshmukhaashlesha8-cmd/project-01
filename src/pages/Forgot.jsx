import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../services/supabase'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'

export default function Forgot() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email.trim()) {
      setMessage('Please type your email')
      return
    }
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset` })
    setBusy(false)
    if (error) {
      setMessage(/rate limit|seconds/i.test(error.message) ? 'Too many tries. Please wait a little and try again' : 'Could not send the email. Please try again')
      return
    }
    setSent(true)
  }

  return (
    <main className="auth">
      <div className="auth-mode"><ThemeToggle /></div>
      <span className="star" style={{ top: '14%', left: '12%', fontSize: '1.6rem' }}>✦</span>
      <div className="auth-card">
        <Link to="/" className="logo auth-logo"><Logo size={34} />p-01</Link>
        <h1>forgot password?</h1>
        {sent ? (
          <p className="auth-sub">If an account exists for that email, a reset link is on its way. Check your inbox and spam folder ✦</p>
        ) : (
          <>
            <p className="auth-sub">no worries, we will send you a link to set a new one</p>
            <form className="auth-form" onSubmit={submit}>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" autoComplete="email" />
              {message && <p className="error">{message}</p>}
              <button className="btn" type="submit" disabled={busy}>{busy ? 'sending…' : 'send reset link'}</button>
            </form>
          </>
        )}
        <p className="auth-alt"><Link to="/login">← back to log in</Link></p>
      </div>
    </main>
  )
}
