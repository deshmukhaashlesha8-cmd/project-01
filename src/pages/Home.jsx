import ShareButton from '../components/ShareButton'

export default function Home({ profile, avatar, base = '/u' }) {
  const words = profile.universe_name.split(' ')
  const last = words.pop()
  return (
    <section className="hero" id="home">
      <span className="star" style={{ top: 70, right: '32%', fontSize: '1.6rem' }}>✦</span>
      <span className="star" style={{ top: 230, right: '12%', fontSize: '1rem', animationDelay: '1.2s' }}>✧</span>
      <span className="star" style={{ bottom: 70, left: '46%', fontSize: '1.3rem', animationDelay: '2.2s' }}>★</span>
      <div className="sticky hs">{profile.recipient ? <>for {profile.recipient} ♡<br />made with love ✦</> : <>hello, i'm @{profile.username} ♡<br />welcome in ✦</>}</div>
      {avatar && <img className="avatar" src={avatar} alt={`${profile.username}'s profile`} />}
      <p className="tag">{profile.tagline || (profile.recipient ? `for ${profile.recipient} ✦` : `@${profile.username}`)}</p>
      <h1>
        {words.length > 0 && <>{words.join(' ')}<br /></>}
        <i>{last}.</i>
      </h1>
      <p className="lead">
        A quiet place for photos, memories and little thoughts.
        No followers, no likes.
      </p>
      <div className="cta-row">
        <a href="#memories" className="btn">see memories</a>
        <ShareButton profile={profile} base={base} />
      </div>
    </section>
  )
}
