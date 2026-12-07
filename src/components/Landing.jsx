import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import './landing.css'

const A = '/assets/landing/'

export default function Landing() {
  const root = useRef(null)
  const emailRef = useRef(null)
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    // paper pieces drift as you scroll
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => el.style.setProperty('--sy', `${window.scrollY}px`))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    // pieces assemble as they scroll into view
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })
    el.querySelectorAll('[data-in]').forEach((n) => io.observe(n))
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  function goLogin() {
    document.getElementById('lp-login')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => emailRef.current?.focus({ preventScroll: true }), 700)
  }

  async function handleLogin(e) {
    e.preventDefault()
    if (!email.trim() || !password) { setMessage('please fill both boxes'); return }
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (error) {
      setMessage(/not confirmed/i.test(error.message) ? 'please confirm your email first' : 'email or password is not right')
      return
    }
    navigate('/app')
  }

  return (
    <main className="lp" ref={root}>
      <div className="lp-stage">
        <img className="lp-abs lp-p-tl" src={`${A}paper-top-left.png`} alt="" aria-hidden="true" />

        <div className="lp-abs lp-env">
          <img src={`${A}envelope.png`} alt="" aria-hidden="true" />
          <img className="lp-seal" src={`${A}wax-seal.png`} alt="" aria-hidden="true" />
        </div>
        <h1 className="lp-title">my little universe</h1>
        <p className="lp-sub">CREATE UR VERSE</p>
        <div className="lp-cta">
          <Link to="/signup" className="lp-btn lp-w1">make Ur verse ➜</Link>
          <button type="button" className="lp-btn alt lp-w2" onClick={goLogin}>log in</button>
        </div>

        <img className="lp-abs lp-p-r" src={`${A}paper-right.png`} alt="" aria-hidden="true" />

        <img className="lp-abs lp-strips" data-in="strips" src={`${A}photo-strips.png`} alt="" aria-hidden="true" />
        <section className="lp-abs lp-note" data-in="note">
          <img src={`${A}note-cluster.png`} alt="" aria-hidden="true" />
          <h2 className="lp-note-h" data-in="tilt">MAKE WISHING UNIVERSE</h2>
          <p className="lp-note-p" data-in="tilt">where u make wishing<br />universe to ur love<br />one♡</p>
          <Link to="/wish" className="lp-btn">make ur wishverse ➜</Link>
        </section>

        <img className="lp-abs lp-p-br" src={`${A}paper-bottom-right.png`} alt="" aria-hidden="true" />

        <div className="lp-abs lp-cardwrap" id="lp-login" data-in="card">
          <img className="lp-star-l" data-in="star" src={`${A}star-left.png`} alt="" aria-hidden="true" />
          <form className="lp-card" onSubmit={handleLogin}>
            <h2 className="lp-login-h">LOGIN</h2>
            <label className="lp-label lp-l1" htmlFor="lp-email">login to ur universe!</label>
            <input id="lp-email" ref={emailRef} className="lp-field lp-i1" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label className="lp-label lp-l2" htmlFor="lp-pass">password</label>
            <input id="lp-pass" className="lp-field lp-i2" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {message && <p className="lp-msg" role="alert">{message}</p>}
            <button className="lp-submit" type="submit" disabled={busy}>{busy ? 'LOGGING IN…' : 'SUBMIT'}</button>
            <p className="lp-foot"><Link to="/forgot">forgot password?</Link> · <Link to="/privacy">privacy</Link></p>
          </form>
          <img className="lp-star-r" data-in="star" src={`${A}star-right.png`} alt="" aria-hidden="true" />
        </div>
      </div>
    </main>
  )
}
