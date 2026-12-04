import { useEffect, useState } from 'react'
import Logo from './Logo'
import { getWishBySlug } from '../services/wish'

function seen() {
  try { return !!sessionStorage.getItem('mlu-splash') } catch { return false }
}

// opening screen. Wish links (/w/...) open like a gift and play every time; other links play once per visit.
export default function Splash() {
  const [wishSlug] = useState(() => {
    const m = window.location.pathname.match(/^\/w\/([^/]+)\/?$/)
    return m ? decodeURIComponent(m[1]) : null
  })
  const [phase, setPhase] = useState(() => (!wishSlug && seen() ? 'done' : 'in')) // in -> open -> done
  const [name, setName] = useState('')

  useEffect(() => {
    if (!wishSlug) return
    let alive = true
    getWishBySlug(wishSlug).then((w) => { if (alive && w?.recipient) setName(w.recipient) }).catch(() => {})
    return () => { alive = false }
  }, [wishSlug])

  useEffect(() => {
    if (phase === 'done') return
    if (!wishSlug) {
      try { sessionStorage.setItem('mlu-splash', '1') } catch { /* ignore */ }
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t1 = setTimeout(() => setPhase('open'), reduce ? 300 : wishSlug ? 2800 : 1900)
    const t2 = setTimeout(() => setPhase('done'), reduce ? 700 : wishSlug ? 3800 : 2900)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (phase === 'done') return null
  return (
    <div className={`splash ${phase}`} aria-hidden="true">
      <div className="splash-half left" />
      <div className="splash-half right" />
      {wishSlug && (
        <>
          <span className="star" style={{ top: '22%', left: '24%', fontSize: '1.6rem' }}>✦</span>
          <span className="star" style={{ top: '30%', right: '22%', fontSize: '1.1rem', animationDelay: '1s' }}>✧</span>
          <span className="star" style={{ bottom: '24%', left: '30%', fontSize: '1.2rem', animationDelay: '2s' }}>★</span>
        </>
      )}
      <div className="splash-logo">
        <Logo size={84} />
        {wishSlug ? (
          <div className="splash-wish">
            <span className="splash-for">{name ? 'a little wish for' : 'a little wish'}</span>
            {name && <span className="splash-name">{name} <i>✦</i></span>}
          </div>
        ) : (
          <span className="splash-word">my little <i>universe.</i></span>
        )}
      </div>
    </div>
  )
}
