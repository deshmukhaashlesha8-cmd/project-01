import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="hero">
      <p className="tag">its all about ashhhhh~</p>
      <h1>my little<br /><i>universe.</i></h1>
      <p className="lead">
        A quiet place for my photos, memories and little thoughts.
        No followers, no likes. Just mine.
      </p>
      <Link to="/memories" className="btn">see my memories</Link>
    </section>
  )
}