import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listPublicUniverses } from '../services/universe'
import { PALETTES } from '../theme'
import ThemeToggle from '../components/ThemeToggle'

export default function Discover() {
  const [list, setList] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    listPublicUniverses().then(setList).catch((e) => { console.error(e); setError('Could not load universes. Please refresh.') })
  }, [])

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">p-01</Link>
        <div className="head-actions">
          <ThemeToggle />
          <Link to="/login" className="link">log in</Link>
          <Link to="/signup" className="btn btn-small">make yours</Link>
        </div>
      </header>
      <main>
        <section className="page">
          <h2>discover</h2>
          <p>Little universes people chose to share with everyone.</p>
          {error && <p className="error">{error}</p>}
          {list === null && !error && <p>loading…</p>}
          {list && list.length === 0 && <p>Nothing here yet. Be the first: set your universe to public.</p>}
          {list && list.length > 0 && (
            <div className="disc-grid">
              {list.map((u) => (
                <Link key={u.username} to={`/u/${u.username}`} className="disc-card" style={{ borderTop: `4px solid ${(PALETTES[u.theme] || PALETTES.cherry)[1]}` }}>
                  <h3>{u.universe_name}</h3>
                  <span className="mono">@{u.username}</span>
                  {u.tagline && <p>{u.tagline}</p>}
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  )
}
