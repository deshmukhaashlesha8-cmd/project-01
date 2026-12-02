import { useEffect, useState } from 'react'
import Logo from './Logo'

function seen() {
  try { return !!sessionStorage.getItem('mlu-splash') } catch { return false }
}

export default function Splash() {
  const [phase, setPhase] = useState(() => (seen() ? 'done' : 'in')) // in -> open -> done

  useEffect(() => {
    if (phase === 'done') return
    try { sessionStorage.setItem('mlu-splash', '1') } catch { /* ignore */ }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t1 = setTimeout(() => setPhase('open'), reduce ? 300 : 1900)
    const t2 = setTimeout(() => setPhase('done'), reduce ? 700 : 2900)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (phase === 'done') return null
  return (
    <div className={`splash ${phase}`} aria-hidden="true">
      <div className="splash-half left" />
      <div className="splash-half right" />
      <div className="splash-logo">
        <Logo size={84} />
        <span className="splash-word">my little <i>universe.</i></span>
      </div>
    </div>
  )
}
