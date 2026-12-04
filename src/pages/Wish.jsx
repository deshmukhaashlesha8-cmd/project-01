import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useSession from '../hooks/useSession'
import Logo from '../components/Logo'
import { getMyWish, createWish } from '../services/wish'

export default function Wish() {
  const { session } = useSession()
  const userId = session?.user?.id
  const navigate = useNavigate()
  const [state, setState] = useState('loading') // loading | none | has | error
  const [existing, setExisting] = useState('')
  const [slug, setSlug] = useState('')
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!userId) return
    getMyWish(userId)
      .then((w) => { if (w) { setExisting(w.slug); setState('has') } else setState('none') })
      .catch((e) => { console.error(e); setState('error') })
  }, [userId])

  if (state === 'has') return <Navigate to={`/w/${existing}`} replace />
  if (state === 'loading') return <p className="center">loading…</p>
  if (state === 'error') return <p className="center">Could not load. Did you run wish.sql? Then refresh.</p>

  async function submit(e) {
    e.preventDefault()
    const s = slug.trim().toLowerCase()
    const r = recipient.trim()
    if (!/^[a-z0-9_-]{3,30}$/.test(s)) { setMessage('The link needs 3 to 30 letters, numbers, - or _'); return }
    if (!r) { setMessage('Who is this wish for?'); return }
    setBusy(true)
    setMessage('')
    try {
      await createWish({ slug: s, universe_name: `a little wish for ${r}`.slice(0, 40), recipient: r })
      navigate(`/w/${s}`)
      return
    } catch (err) {
      console.error(err)
      setMessage(err?.code === '23505' ? 'That link is taken. Try another one' : 'Could not create it. Please try again')
    }
    setBusy(false)
  }

  return (
    <main className="auth">
      <div className="auth-card">
        <Link to="/" className="logo auth-logo"><Logo size={34} />p-01</Link>
        <h1>a wish universe</h1>
        <p className="auth-sub">a separate page to wish someone. Your own universe stays exactly as it is ✦</p>
        <form className="auth-form" onSubmit={submit}>
          <input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Who is it for? (a name)" aria-label="Recipient" maxLength={40} />
          <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Link name, e.g. riya-birthday" aria-label="Link name" maxLength={30} autoCapitalize="none" />
          <span className="mono auth-url">{window.location.host}/w/{slug.trim().toLowerCase() || 'riya-birthday'}</span>
          {message && <p className="error">{message}</p>}
          <button className="btn" type="submit" disabled={busy}>{busy ? 'creating…' : 'create wish universe'}</button>
        </form>
        <p className="auth-alt"><Link to="/app">← back to my universe</Link></p>
      </div>
    </main>
  )
}
