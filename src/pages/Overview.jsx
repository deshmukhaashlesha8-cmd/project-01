import { Link } from 'react-router-dom'
import Logo from '../components/Logo'

const inside = ['photo memories', 'songs on repeat', 'your own story', 'private or link-only']

export default function Overview() {
  return (
    <>
      <header
  className="header"
  style={{ '--line': '#F4EDE1', background: '#F4EDE1', borderBottom: '1px solid #E3D8C8' }}
>
        <span className="logo"><Logo size={26} />p-01</span>
        <div className="topbar-wrap">
          <header className="topbar">
            <span className="logo"><Logo size={26} />p-01</span>
            <nav className="topbar-nav">
              <Link to="/discover" className="tb-discover">discover</Link>
              <Link to="/login">log in</Link>
              <Link to="/signup" className="btn btn-small">make yours</Link>
            </nav>
          </header>
        </div>
      </header>
      <main>
        <section className="hero landing-hero" id="home">
          <div className="landing-copy">
            <p className="tag">a little corner of the internet</p>
            <h1>my little<br /><i>universe.</i></h1>
            <p className="lead">
              Make a page that feels like you: photos, songs and small thoughts in one place.
              Share it with a single link. No followers, no likes.
            </p>
            <div className="cta-row">
              <Link to="/signup" className="btn">make your universe</Link>
              <Link to="/login" className="btn btn-ghost">log in</Link>
            </div>
            <p className="mono landing-note">free to make · takes a minute</p>
          </div>

          <div className="collage" aria-hidden="true">
            <span className="star" style={{ top: '4%', right: '30%', fontSize: '1.6rem' }}>✦</span>
            <span className="star" style={{ bottom: '12%', left: '4%', fontSize: '1rem', animationDelay: '1.2s' }}>✧</span>
            <div className="polaroid p1">
              <div className="pic" style={{ background: 'linear-gradient(135deg,#EBCFC7,#C85B53)' }}><span>✦</span></div>
              <span className="cap">summer '26 ♡</span>
            </div>
            <div className="polaroid p2">
              <div className="pic" style={{ background: 'linear-gradient(160deg,#E8DCC6,#873B43)' }}><span>✧</span></div>
              <span className="cap">night walks</span>
            </div>
            <div className="sticky">your corner,<br />your rules ✦</div>
            <div className="url-pill mono">{window.location.host}/u/you</div>
          </div>
        </section>
      </main>

      <div className="cream-band">
        <div className="band-inner">
        <section className="page">
          <h2>what goes in a universe</h2>
          <div className="pills">
            {inside.map((l) => <span key={l}>{l}</span>)}
          </div>
          <div className="cta-row">
            <Link to="/signup" className="btn">make your universe</Link>
          </div>
        </section>
        </div>
        <footer className="footer">my little universe ✦ everyone gets a corner · <Link to="/privacy">privacy</Link></footer>
      </div>
    </>
  )
}
