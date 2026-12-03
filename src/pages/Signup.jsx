import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { usernameTaken } from '../services/universe'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'

export default function Signup() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const name = username.trim().toLowerCase()

  async function handleSubmit(e) {
    e.preventDefault()
    if (!/^[a-z0-9_]{3,20}$/.test(name)) {
      setMessage('Username needs 3 to 20 letters, numbers or underscores')
      return
    }
    if (!email.trim() || password.length < 6) {
      setMessage('Add your email and a password of at least 6 characters')
      return
    }
    setBusy(true)
    setMessage('')
    try {
      if (await usernameTaken(name)) {
        setMessage('That username is taken. Try another one')
        setBusy(false)
        return
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { username: name } },
      })
      if (error) throw error
      if (data.session) {
        navigate('/app')
        return
      }
      setDone(true)
      setMessage('Check your email to confirm your account, then log in.')
    } catch (err) {
      console.error(err)
      setMessage(err?.message || 'Could not sign up. Please try again')
    }
    setBusy(false)
  }

  return (
    <main className="auth">
      <div className="auth-mode"><ThemeToggle /></div>
      <span className="star" style={{ top: '12%', right: '14%', fontSize: '1.6rem' }}>✦</span>
      <span className="star" style={{ bottom: '14%', left: '10%', fontSize: '1.2rem', animationDelay: '1.2s' }}>✧</span>
      <div className="auth-card">
        <Link to="/" className="logo auth-logo"><Logo size={34} />p-01</Link>
        <h1>make your universe</h1>
        <p className="auth-sub">a little corner that is all yours ✦</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" aria-label="Username" maxLength={20} autoCapitalize="none" autoComplete="username" />
          <span className="mono auth-url">{window.location.host}/u/{name || 'yourname'}</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" autoComplete="email" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" aria-label="Password" autoComplete="new-password" />
          {message && <p className={done ? 'note' : 'error'}>{message}</p>}
          <button className="btn" type="submit" disabled={busy}>{busy ? 'creating…' : 'create my universe'}</button>
        </form>
        <p className="note">By signing up you agree to the <Link to="/privacy">privacy &amp; rules</Link>.</p>
        <p className="auth-alt">already have one? <Link to="/login">log in</Link></p>
      </div>
      <Link to="/" className="auth-back">← back home</Link>
    </main>
  )
}
