import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'

const likes = ['cherries', 'film cameras', 'old magazines', 'night walks', 'chocolate']

export default function Overview() {
  return (
    <>
      <header className="header">
        <span className="logo">p-01</span>
        <Link to="/login" className="btn btn-small">log in</Link>
      </header>
      <main>
        <section className="hero">
          <p className="tag">its all about ashhhhh~</p>
          <h1>my little<br /><i>universe.</i></h1>
          <p className="lead">
            A quiet place for my photos, memories and little thoughts.
            No followers, no likes. Just mine.
          </p>
          <Link to="/login" className="btn">log in to see everything</Link>{' '}
          <Link to="/signup" className="btn btn-ghost">make your own universe</Link>
        </section>

        <section className="page">
          <h2>about me</h2>
          <p className="about-text">
            Computer engineering student. Builder of odd little worlds. Cute on the outside,
            dangerous with a laptop.
          </p>
          <div className="pills">
            {likes.map((l) => <span key={l}>{l}</span>)}
          </div>
        </section>

        <section className="page">
          <h2>inside my universe</h2>
          <p>Memories, songs, sticky notes and more. Log in to see the full view.</p>
          <div className="teaser">
            {['#E3D8C8', '#EBCFC7', '#D8C7B0'].map((c) => (
              <div key={c} className="teaser-card" style={{ background: c }} />
            ))}
            <Link to="/login" className="teaser-lock"><Lock size={18} /> log in to unlock</Link>
          </div>
        </section>
      </main>
    </>
  )
}