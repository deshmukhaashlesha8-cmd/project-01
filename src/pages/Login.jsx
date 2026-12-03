import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'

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
      setMessage(/not confirmed/i.test(error.message) ? 'Please confirm your email first, then log in' : 'Email or password is not right')
      return
    }
    navigate('/app')
  }

  return (
    <main className="auth">
      <div className="auth-mode"><ThemeToggle /></div>
      <span className="star" style={{ top: '14%', left: '12%', fontSize: '1.6rem' }}>✦</span>
      <span className="star" style={{ bottom: '16%', right: '10%', fontSize: '1.2rem', animationDelay: '1.2s' }}>✧</span>
      <div className="auth-card">
        <Link to="/" className="logo auth-logo"><Logo size={34} />p-01</Link>
        <h1>welcome back</h1>
        <p className="auth-sub">your little universe is waiting ✦</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" autoComplete="email" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" aria-label="Password" autoComplete="current-password" />
          <div className="auth-row"><Link to="/forgot">forgot password?</Link></div>
          {message && <p className="error">{message}</p>}
          <button className="btn" type="submit" disabled={busy}>{busy ? 'logging in…' : 'log in'}</button>
        </form>
        <p className="auth-alt">new here? <Link to="/signup">make your universe</Link></p>
      </div>
      <Link to="/" className="auth-back">← back home</Link>
    </main>
  )
}
