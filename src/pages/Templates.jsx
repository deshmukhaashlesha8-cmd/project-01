import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'
import TemplatePreview from '../components/TemplatePreview'
import { Sticker, PAID_STICKERS, STICKER_SETS } from '../components/Stickers'
import { TEMPLATES } from '../templates'
import useSession from '../hooks/useSession'
import { markInterest } from '../services/templates'

export default function Templates() {
  const { session } = useSession()
  const [msg, setMsg] = useState('')

  async function want(id, name) {
    try {
      await markInterest(id)
      setMsg(`Noted! You will hear about "${name}" first.`)
    } catch (e) {
      console.error(e)
      setMsg('Could not save that. Please try again')
    }
  }

  const cta = (t) => {
    if (!session) return <Link className="btn btn-small" to="/signup">start free</Link>
    if (t.price === 0) return <Link className="btn btn-small" to="/app">use in my universe</Link>
    return <button className="btn btn-ghost btn-small" onClick={() => want(t.id, t.name)}>I want this</button>
  }

  return (
    <>
      <header className="header">
        <Link to="/" className="logo"><Logo size={26} />p-01</Link>
        <div className="head-actions">
          <ThemeToggle />
          <Link to="/discover" className="link">discover</Link>
          {session ? <Link to="/app" className="btn btn-small">my universe</Link> : <Link to="/signup" className="btn btn-small">make yours</Link>}
        </div>
      </header>
      <main>
        <section className="page">
          <h2>templates</h2>
          <p>Start with a look made for the moment: birthdays, anniversaries, best friends. Change anything after.</p>
          {msg && <p className="note">{msg}</p>}
          <div className="tpl-grid">
            {TEMPLATES.map((t) => (
              <div className="tpl-card" key={t.id}>
                <TemplatePreview items={t.items} />
                <div className="tpl-top">
                  <b>{t.name}</b>
                  <span className={t.price === 0 ? 'tpl-badge' : 'tpl-badge paid'}>{t.price === 0 ? 'free' : `₹${t.price}`}</span>
                </div>
                <span className="mono">{t.occasion}</span>
                <p>{t.blurb}</p>
                {cta(t)}
              </div>
            ))}
          </div>
        </section>

        <section className="page">
          <h2>sticker packs</h2>
          <p>Three stickers are free. The rest of the glam pack is paid.</p>
          <div className="pack-row">
            {STICKER_SETS.glam.map((c) => (
              <span className="pack-item" key={c}>
                <Sticker content={c} />
                {PAID_STICKERS.has(c) && <i className="lock">🔒</i>}
              </span>
            ))}
            {session
              ? <button className="btn btn-ghost btn-small" onClick={() => want('pack-glam', 'Glam sticker pack')}>I want the full pack</button>
              : <Link className="btn btn-small" to="/signup">start free</Link>}
          </div>
        </section>
      </main>
      <footer className="footer">my little universe ✦ everyone gets a corner · <Link to="/privacy">privacy</Link></footer>
    </>
  )
}
